import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { SettingValueType } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import {
  awardCertificationPageSettingKey,
  fallbackAwardCertificationPageConfig,
  type AwardCertificationCertification,
  type AwardCertificationMilestone,
  type AwardCertificationPageConfig,
  type AwardCertificationPillar,
} from '@/lib/about-content';
import { getCurrentAdminUser, hasPermission, permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

function redirectWithError(request: Request, message: string) {
  const url = buildAdminRedirectUrl(request, '/admin/award-and-certification');
  url.searchParams.set('error', message);

  return NextResponse.redirect(url, 303);
}

function stringValue(formData: FormData, key: keyof AwardCertificationPageConfig) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function stringArray(formData: FormData, key: string) {
  return Array.from(new Set(formData.getAll(key).filter((value): value is string => typeof value === 'string' && value.length > 0)));
}

function stringArrayPreserveEmpty(formData: FormData, key: string) {
  return formData.getAll(key).map((value) => (typeof value === 'string' ? value.trim() : ''));
}

function lineItems(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 4);
}

function safePillarIconKey(value: string, fallback: AwardCertificationPillar['iconKey']) {
  return value === 'globe' || value === 'activity' || value === 'book' ? value : fallback;
}

function safeCertificationIconKey(value: string, fallback: AwardCertificationCertification['iconKey']) {
  return value === 'award' || value === 'medal' || value === 'gavel' ? value : fallback;
}

function coalesce(value: string, fallback: string) {
  return value || fallback;
}

async function filterExistingAwardIds(ids: string[]) {
  if (ids.length === 0) {
    return [];
  }

  const existing = await prisma.award.findMany({
    where: {
      id: {
        in: ids,
      },
    },
    select: {
      id: true,
    },
  });
  const existingIds = new Set(existing.map((award) => award.id));

  return ids.filter((id) => existingIds.has(id));
}

async function filterExistingMediaIds(ids: (string | null)[]) {
  const requestedIds = ids.filter((id): id is string => Boolean(id));

  if (requestedIds.length === 0) {
    return new Set<string>();
  }

  const existing = await prisma.media.findMany({
    where: {
      id: {
        in: requestedIds,
      },
    },
    select: {
      id: true,
    },
  });

  return new Set(existing.map((media) => media.id));
}

function parsePillars(formData: FormData, existingMediaIds: Set<string>): AwardCertificationPillar[] {
  const titles = stringArrayPreserveEmpty(formData, 'pillarTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'pillarDescription');
  const items = stringArrayPreserveEmpty(formData, 'pillarItems');
  const iconKeys = stringArrayPreserveEmpty(formData, 'pillarIconKey');
  const iconImageIds = stringArrayPreserveEmpty(formData, 'pillarIconImageId');
  const count = Math.max(titles.length, descriptions.length, items.length, iconKeys.length, iconImageIds.length);

  return Array.from({ length: count }, (_, index) => {
    const title = (titles[index] ?? '').trim();
    const description = (descriptions[index] ?? '').trim();

    if (!title && !description) {
      return null;
    }

    const fallback = fallbackAwardCertificationPageConfig.pillars[index] ?? fallbackAwardCertificationPageConfig.pillars[0];
    const iconImageId = iconImageIds[index] || null;

    return {
      iconKey: safePillarIconKey(iconKeys[index] ?? '', fallback.iconKey),
      iconImageId: iconImageId && existingMediaIds.has(iconImageId) ? iconImageId : null,
      title: title || fallback.title,
      description: description || fallback.description,
      items: lineItems(items[index] ?? ''),
    };
  }).filter((pillar): pillar is AwardCertificationPillar => Boolean(pillar && pillar.title && pillar.description));
}

function parseCertifications(formData: FormData, existingMediaIds: Set<string>): AwardCertificationCertification[] {
  const titles = stringArrayPreserveEmpty(formData, 'certificationTitle');
  const iconKeys = stringArrayPreserveEmpty(formData, 'certificationIconKey');
  const iconImageIds = stringArrayPreserveEmpty(formData, 'certificationIconImageId');
  const count = Math.max(titles.length, iconKeys.length, iconImageIds.length);

  return Array.from({ length: count }, (_, index) => {
    const title = (titles[index] ?? '').trim();
    if (!title) {
      return null;
    }

    const fallback = fallbackAwardCertificationPageConfig.certifications[index] ?? fallbackAwardCertificationPageConfig.certifications[0];
    const iconImageId = iconImageIds[index] || null;

    return {
      iconKey: safeCertificationIconKey(iconKeys[index] ?? '', fallback.iconKey),
      iconImageId: iconImageId && existingMediaIds.has(iconImageId) ? iconImageId : null,
      title,
    };
  }).filter((certification): certification is AwardCertificationCertification => Boolean(certification));
}

function parseMilestones(formData: FormData): AwardCertificationMilestone[] {
  const years = stringArrayPreserveEmpty(formData, 'milestoneYear');
  const titles = stringArrayPreserveEmpty(formData, 'milestoneTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'milestoneDescription');

  const count = Math.max(years.length, titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const year = (years[index] ?? '').trim();
    const title = (titles[index] ?? '').trim();
    const description = (descriptions[index] ?? '').trim();

    if (!year && !title && !description) {
      return null;
    }

    return {
      year,
      title,
      description,
    };
  }).filter((milestone): milestone is AwardCertificationMilestone => Boolean(milestone && (milestone.year || milestone.title)));
}

export async function POST(request: Request) {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(admin, permissionKeys.contentUpdate)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const formData = await request.formData();
  const featuredAwardIds = await filterExistingAwardIds(stringArray(formData, 'featuredAwardIds'));
  const rawGalleryImageIds = stringArrayPreserveEmpty(formData, 'galleryImageIds').map((id) => id || null);
  const introImageId = stringValue(formData, 'introImageId') || null;
  const rawPillarIconImageIds = stringArrayPreserveEmpty(formData, 'pillarIconImageId').map((id) => id || null);
  const rawCertificationIconImageIds = stringArrayPreserveEmpty(formData, 'certificationIconImageId').map((id) => id || null);
  const existingMediaIds = await filterExistingMediaIds([
    introImageId,
    ...rawGalleryImageIds,
    ...rawPillarIconImageIds,
    ...rawCertificationIconImageIds,
  ]);
  const galleryImageIds = rawGalleryImageIds.map((id) => (id && existingMediaIds.has(id) ? id : null));

  const config: AwardCertificationPageConfig = {
    heroEyebrow: coalesce(stringValue(formData, 'heroEyebrow'), fallbackAwardCertificationPageConfig.heroEyebrow),
    heroTitle: coalesce(stringValue(formData, 'heroTitle'), fallbackAwardCertificationPageConfig.heroTitle),
    heroDescription: coalesce(stringValue(formData, 'heroDescription'), fallbackAwardCertificationPageConfig.heroDescription),
    introTitle: coalesce(stringValue(formData, 'introTitle'), fallbackAwardCertificationPageConfig.introTitle),
    introDescription: coalesce(stringValue(formData, 'introDescription'), fallbackAwardCertificationPageConfig.introDescription),
    campusMetricValue: coalesce(stringValue(formData, 'campusMetricValue'), fallbackAwardCertificationPageConfig.campusMetricValue),
    campusMetricLabel: coalesce(stringValue(formData, 'campusMetricLabel'), fallbackAwardCertificationPageConfig.campusMetricLabel),
    excellenceMetricValue: coalesce(stringValue(formData, 'excellenceMetricValue'), fallbackAwardCertificationPageConfig.excellenceMetricValue),
    excellenceMetricLabel: coalesce(stringValue(formData, 'excellenceMetricLabel'), fallbackAwardCertificationPageConfig.excellenceMetricLabel),
    introImageId: introImageId && existingMediaIds.has(introImageId) ? introImageId : null,
    introBadgeTitle: coalesce(stringValue(formData, 'introBadgeTitle'), fallbackAwardCertificationPageConfig.introBadgeTitle),
    introBadgeDescription: coalesce(stringValue(formData, 'introBadgeDescription'), fallbackAwardCertificationPageConfig.introBadgeDescription),
    featuredTitle: coalesce(stringValue(formData, 'featuredTitle'), fallbackAwardCertificationPageConfig.featuredTitle),
    featuredDescription: coalesce(stringValue(formData, 'featuredDescription'), fallbackAwardCertificationPageConfig.featuredDescription),
    featuredAwardIds,
    pillarsTitle: coalesce(stringValue(formData, 'pillarsTitle'), fallbackAwardCertificationPageConfig.pillarsTitle),
    pillarsDescription: coalesce(stringValue(formData, 'pillarsDescription'), fallbackAwardCertificationPageConfig.pillarsDescription),
    pillars: parsePillars(formData, existingMediaIds),
    certificationsTitle: coalesce(stringValue(formData, 'certificationsTitle'), fallbackAwardCertificationPageConfig.certificationsTitle),
    certifications: parseCertifications(formData, existingMediaIds),
    milestonesTitle: coalesce(stringValue(formData, 'milestonesTitle'), fallbackAwardCertificationPageConfig.milestonesTitle),
    milestones: parseMilestones(formData),
    galleryTitle: coalesce(stringValue(formData, 'galleryTitle'), fallbackAwardCertificationPageConfig.galleryTitle),
    galleryImageIds,
    ctaTitle: coalesce(stringValue(formData, 'ctaTitle'), fallbackAwardCertificationPageConfig.ctaTitle),
    ctaDescription: coalesce(stringValue(formData, 'ctaDescription'), fallbackAwardCertificationPageConfig.ctaDescription),
    primaryCtaLabel: coalesce(stringValue(formData, 'primaryCtaLabel'), fallbackAwardCertificationPageConfig.primaryCtaLabel),
    primaryCtaUrl: coalesce(stringValue(formData, 'primaryCtaUrl'), fallbackAwardCertificationPageConfig.primaryCtaUrl),
    secondaryCtaLabel: coalesce(stringValue(formData, 'secondaryCtaLabel'), fallbackAwardCertificationPageConfig.secondaryCtaLabel),
    secondaryCtaUrl: coalesce(stringValue(formData, 'secondaryCtaUrl'), fallbackAwardCertificationPageConfig.secondaryCtaUrl),
  };

  if (!config.heroTitle || !config.ctaTitle) {
    return redirectWithError(request, 'Hero title and CTA title are required.');
  }

  await prisma.siteSetting.upsert({
    where: { key: awardCertificationPageSettingKey },
    update: {
      label: 'Award And Certification Page',
      group: 'about',
      valueType: SettingValueType.JSON,
      valueString: null,
      valueNumber: null,
      valueBoolean: null,
      valueJson: config,
      mediaId: null,
      isPublic: true,
      updatedById: admin.id,
    },
    create: {
      key: awardCertificationPageSettingKey,
      label: 'Award And Certification Page',
      group: 'about',
      valueType: SettingValueType.JSON,
      valueJson: config,
      valueString: null,
      isPublic: true,
      updatedById: admin.id,
    },
  });

  revalidatePath('/admin/award-and-certification');
  revalidatePath('/about/award-and-certification');
  revalidatePath('/sitemap.xml');

  return redirectTo(request, '/admin/award-and-certification?saved=1');
}
