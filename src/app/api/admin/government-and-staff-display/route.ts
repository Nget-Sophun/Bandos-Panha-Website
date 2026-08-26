import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { SettingValueType } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys } from '@/lib/auth';
import { emptyGovernmentStaffDisplayConfig, governmentStaffDisplaySettingKey, type GovernmentStaffDisplayConfig } from '@/lib/about-content';
import { prisma } from '@/lib/db';

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

function redirectWithError(request: Request, message: string) {
  const url = buildAdminRedirectUrl(request, '/admin/government-and-staff-display');
  url.searchParams.set('error', message);

  return NextResponse.redirect(url, 303);
}

function stringValue(formData: FormData, key: keyof GovernmentStaffDisplayConfig) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function stringArray(formData: FormData, key: keyof GovernmentStaffDisplayConfig) {
  return Array.from(new Set(formData.getAll(key).filter((value): value is string => typeof value === 'string' && value.length > 0)));
}

function coalesce(value: string, fallback: string) {
  return value || fallback;
}

async function filterExistingStaffIds(ids: string[]) {
  if (ids.length === 0) {
    return [];
  }

  const existing = await prisma.staffProfile.findMany({
    where: {
      id: {
        in: ids,
      },
    },
    select: {
      id: true,
    },
  });
  const existingIds = new Set(existing.map((profile) => profile.id));

  return ids.filter((id) => existingIds.has(id));
}

async function filterExistingMediaId(id: string | null) {
  if (!id) {
    return null;
  }

  const existing = await prisma.media.findUnique({
    where: { id },
    select: { id: true },
  });

  return existing?.id ?? null;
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
  const featuredStaffIds = (await filterExistingStaffIds(stringArray(formData, 'featuredStaffIds'))).slice(0, 1);
  const leadershipStaffIds = await filterExistingStaffIds(stringArray(formData, 'leadershipStaffIds'));
  const teachingStaffIds = await filterExistingStaffIds(stringArray(formData, 'teachingStaffIds'));
  const heroImageId = await filterExistingMediaId(stringValue(formData, 'heroImageId') || null);
  const config: GovernmentStaffDisplayConfig = {
    heroTitle: coalesce(stringValue(formData, 'heroTitle'), emptyGovernmentStaffDisplayConfig.heroTitle),
    heroDescription: coalesce(stringValue(formData, 'heroDescription'), emptyGovernmentStaffDisplayConfig.heroDescription),
    heroImageId,
    featuredStaffIds,
    leadershipStaffIds,
    teachingStaffIds,
  };

  if (!config.heroTitle || !config.heroDescription) {
    return redirectWithError(request, 'Hero title and description are required.');
  }

  await prisma.siteSetting.upsert({
    where: { key: governmentStaffDisplaySettingKey },
    update: {
      label: 'Government And Staff Display',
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
      key: governmentStaffDisplaySettingKey,
      label: 'Government And Staff Display',
      group: 'about',
      valueType: SettingValueType.JSON,
      valueJson: config,
      valueString: null,
      isPublic: true,
      updatedById: admin.id,
    },
  });

  revalidatePath('/admin/government-and-staff-display');
  revalidatePath('/about/government-and-staff');
  revalidatePath('/sitemap.xml');

  return redirectTo(request, '/admin/government-and-staff-display?saved=1');
}
