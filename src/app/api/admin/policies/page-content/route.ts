import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { SettingValueType } from '../../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import {
  fallbackPoliciesPageConfig,
  policiesPageSettingKey,
  type PoliciesPageCategory,
  type PoliciesPageConfig,
  type PoliciesPageFaq,
  type PoliciesPageIconKey,
  type PoliciesPageIntroBadge,
} from '@/lib/about-content';
import { getCurrentAdminUser, hasPermission, permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

function redirectWithError(request: Request, message: string) {
  const url = buildAdminRedirectUrl(request, '/admin/policies');
  url.searchParams.set('pageError', message);

  return NextResponse.redirect(url, 303);
}

function stringValue(formData: FormData, key: keyof PoliciesPageConfig) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function stringArrayPreserveEmpty(formData: FormData, key: string) {
  return formData.getAll(key).map((value) => (typeof value === 'string' ? value.trim() : ''));
}

function stringArray(formData: FormData, key: string) {
  return Array.from(new Set(formData.getAll(key).filter((value): value is string => typeof value === 'string' && value.length > 0)));
}

function coalesce(value: string, fallback: string) {
  return value || fallback;
}

function safeIconKey(value: string, fallback: PoliciesPageIconKey): PoliciesPageIconKey {
  return value === 'shield' || value === 'book' || value === 'verified' || value === 'gavel' || value === 'users' || value === 'file'
    ? value
    : fallback;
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

async function filterExistingPolicyIds(ids: string[]) {
  if (ids.length === 0) {
    return [];
  }

  const existing = await prisma.policy.findMany({
    where: {
      id: {
        in: ids,
      },
      documentMediaId: {
        not: null,
      },
    },
    select: {
      id: true,
    },
  });
  const existingIds = new Set(existing.map((policy) => policy.id));

  return ids.filter((id) => existingIds.has(id));
}

function parseIntroBadges(formData: FormData, existingMediaIds: Set<string>): PoliciesPageIntroBadge[] {
  const labels = stringArrayPreserveEmpty(formData, 'introBadgeLabel');
  const iconKeys = stringArrayPreserveEmpty(formData, 'introBadgeIconKey');
  const iconImageIds = stringArrayPreserveEmpty(formData, 'introBadgeIconImageId');
  const count = Math.max(labels.length, iconKeys.length, iconImageIds.length);

  return Array.from({ length: count }, (_, index) => {
    const fallback = fallbackPoliciesPageConfig.introBadges[index] ?? fallbackPoliciesPageConfig.introBadges[0];
    const iconImageId = iconImageIds[index] || null;

    return {
      iconKey: safeIconKey(iconKeys[index] ?? '', fallback.iconKey),
      iconImageId: iconImageId && existingMediaIds.has(iconImageId) ? iconImageId : null,
      label: coalesce(labels[index] ?? '', fallback.label),
    };
  }).filter((badge) => badge.label);
}

function parseFaqs(formData: FormData): PoliciesPageFaq[] {
  const questions = stringArrayPreserveEmpty(formData, 'faqQuestion');
  const answers = stringArrayPreserveEmpty(formData, 'faqAnswer');
  const count = Math.max(questions.length, answers.length);

  return Array.from({ length: count }, (_, index) => {
    const fallback = fallbackPoliciesPageConfig.faqs[index] ?? fallbackPoliciesPageConfig.faqs[0];

    return {
      question: coalesce(questions[index] ?? '', fallback.question),
      answer: coalesce(answers[index] ?? '', fallback.answer),
    };
  }).filter((faq) => faq.question && faq.answer);
}

function parsePolicyCategories(formData: FormData, existingMediaIds: Set<string>): PoliciesPageCategory[] {
  const categoryTitles = stringArrayPreserveEmpty(formData, 'policyCategoryTitle');
  const parentIndexes = stringArrayPreserveEmpty(formData, 'policySubcategoryParentIndex');
  const subcategoryTitles = stringArrayPreserveEmpty(formData, 'policySubcategoryTitle');
  const subcategoryDescriptions = stringArrayPreserveEmpty(formData, 'policySubcategoryDescription');
  const subcategoryDocumentMediaIds = stringArrayPreserveEmpty(formData, 'policySubcategoryDocumentMediaId');

  const categories = categoryTitles.map((title) => ({
    title,
    subcategories: [] as PoliciesPageCategory['subcategories'],
  }));

  const subcategoryCount = Math.max(
    parentIndexes.length,
    subcategoryTitles.length,
    subcategoryDescriptions.length,
    subcategoryDocumentMediaIds.length,
  );

  for (let index = 0; index < subcategoryCount; index += 1) {
    const parentIndex = Number.parseInt(parentIndexes[index] ?? '', 10);

    if (!Number.isInteger(parentIndex) || !categories[parentIndex]) {
      continue;
    }

    const title = subcategoryTitles[index] ?? '';
    const description = subcategoryDescriptions[index] ?? '';
    const documentMediaId = subcategoryDocumentMediaIds[index] || null;

    if (!title && !description && !documentMediaId) {
      continue;
    }

    categories[parentIndex].subcategories.push({
      title,
      description,
      documentMediaId: documentMediaId && existingMediaIds.has(documentMediaId) ? documentMediaId : null,
    });
  }

  const parsed = categories
    .map((category, index) => {
      const fallback = fallbackPoliciesPageConfig.policyCategories[index] ?? fallbackPoliciesPageConfig.policyCategories[0];

      return {
        title: coalesce(category.title, fallback.title),
        subcategories: category.subcategories
          .map((subcategory, subcategoryIndex) => {
            const subcategoryFallback = fallback.subcategories[subcategoryIndex] ?? fallback.subcategories[0];

            return {
              title: coalesce(subcategory.title, subcategoryFallback?.title ?? ''),
              description: coalesce(subcategory.description, subcategoryFallback?.description ?? ''),
              documentMediaId: subcategory.documentMediaId,
            };
          })
          .filter((subcategory) => subcategory.title && subcategory.description),
      };
    })
    .filter((category) => category.title && category.subcategories.length > 0);

  return parsed.length > 0 ? parsed : fallbackPoliciesPageConfig.policyCategories;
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
  const highlightImageId = stringValue(formData, 'highlightImageId') || null;
  const highlightIconImageId = stringValue(formData, 'highlightIconImageId') || null;
  const secondaryHighlightIconImageId = stringValue(formData, 'secondaryHighlightIconImageId') || null;
  const rawIntroBadgeIconIds = stringArrayPreserveEmpty(formData, 'introBadgeIconImageId').map((id) => id || null);
  const rawPolicySubcategoryDocumentMediaIds = stringArrayPreserveEmpty(formData, 'policySubcategoryDocumentMediaId').map((id) => id || null);
  const generalPolicyIds = await filterExistingPolicyIds(stringArray(formData, 'generalPolicyIds'));
  const academicPolicyIds = await filterExistingPolicyIds(stringArray(formData, 'academicPolicyIds'));
  const conductPolicyIds = await filterExistingPolicyIds(stringArray(formData, 'conductPolicyIds'));
  const privacyPolicyIds = await filterExistingPolicyIds(stringArray(formData, 'privacyPolicyIds'));
  const documentPolicyIds = await filterExistingPolicyIds(stringArray(formData, 'documentPolicyIds'));
  const existingMediaIds = await filterExistingMediaIds([
    highlightImageId,
    highlightIconImageId,
    secondaryHighlightIconImageId,
    ...rawIntroBadgeIconIds,
    ...rawPolicySubcategoryDocumentMediaIds,
  ]);

  const config: PoliciesPageConfig = {
    heroEyebrow: coalesce(stringValue(formData, 'heroEyebrow'), fallbackPoliciesPageConfig.heroEyebrow),
    heroTitle: coalesce(stringValue(formData, 'heroTitle'), fallbackPoliciesPageConfig.heroTitle),
    heroDescription: coalesce(stringValue(formData, 'heroDescription'), fallbackPoliciesPageConfig.heroDescription),
    introTitle: coalesce(stringValue(formData, 'introTitle'), fallbackPoliciesPageConfig.introTitle),
    introDescription: coalesce(stringValue(formData, 'introDescription'), fallbackPoliciesPageConfig.introDescription),
    introBadges: parseIntroBadges(formData, existingMediaIds),
    highlightTitle: coalesce(stringValue(formData, 'highlightTitle'), fallbackPoliciesPageConfig.highlightTitle),
    highlightDescription: coalesce(stringValue(formData, 'highlightDescription'), fallbackPoliciesPageConfig.highlightDescription),
    highlightIconKey: safeIconKey(stringValue(formData, 'highlightIconKey'), fallbackPoliciesPageConfig.highlightIconKey),
    highlightIconImageId: highlightIconImageId && existingMediaIds.has(highlightIconImageId) ? highlightIconImageId : null,
    highlightImageId: highlightImageId && existingMediaIds.has(highlightImageId) ? highlightImageId : null,
    secondaryHighlightTitle: coalesce(stringValue(formData, 'secondaryHighlightTitle'), fallbackPoliciesPageConfig.secondaryHighlightTitle),
    secondaryHighlightDescription: coalesce(stringValue(formData, 'secondaryHighlightDescription'), fallbackPoliciesPageConfig.secondaryHighlightDescription),
    secondaryHighlightIconKey: safeIconKey(stringValue(formData, 'secondaryHighlightIconKey'), fallbackPoliciesPageConfig.secondaryHighlightIconKey),
    secondaryHighlightIconImageId: secondaryHighlightIconImageId && existingMediaIds.has(secondaryHighlightIconImageId) ? secondaryHighlightIconImageId : null,
    generalSectionTitle: coalesce(stringValue(formData, 'generalSectionTitle'), fallbackPoliciesPageConfig.generalSectionTitle),
    academicSectionTitle: coalesce(stringValue(formData, 'academicSectionTitle'), fallbackPoliciesPageConfig.academicSectionTitle),
    conductSectionTitle: coalesce(stringValue(formData, 'conductSectionTitle'), fallbackPoliciesPageConfig.conductSectionTitle),
    privacySectionTitle: coalesce(stringValue(formData, 'privacySectionTitle'), fallbackPoliciesPageConfig.privacySectionTitle),
    generalPolicyIds,
    academicPolicyIds,
    conductPolicyIds,
    privacyPolicyIds,
    policyCategories: parsePolicyCategories(formData, existingMediaIds),
    documentPolicyIds,
    documentsTitle: coalesce(stringValue(formData, 'documentsTitle'), fallbackPoliciesPageConfig.documentsTitle),
    documentsDescription: coalesce(stringValue(formData, 'documentsDescription'), fallbackPoliciesPageConfig.documentsDescription),
    faqTitle: coalesce(stringValue(formData, 'faqTitle'), fallbackPoliciesPageConfig.faqTitle),
    faqs: parseFaqs(formData),
    ctaTitle: coalesce(stringValue(formData, 'ctaTitle'), fallbackPoliciesPageConfig.ctaTitle),
    ctaDescription: coalesce(stringValue(formData, 'ctaDescription'), fallbackPoliciesPageConfig.ctaDescription),
    emailLabel: coalesce(stringValue(formData, 'emailLabel'), fallbackPoliciesPageConfig.emailLabel),
    contactEmail: coalesce(stringValue(formData, 'contactEmail'), fallbackPoliciesPageConfig.contactEmail),
    phoneLabel: coalesce(stringValue(formData, 'phoneLabel'), fallbackPoliciesPageConfig.phoneLabel),
    contactPhone: coalesce(stringValue(formData, 'contactPhone'), fallbackPoliciesPageConfig.contactPhone),
  };

  if (!config.heroTitle || !config.introTitle || !config.ctaTitle) {
    return redirectWithError(request, 'Hero title, intro title, and CTA title are required.');
  }

  await prisma.siteSetting.upsert({
    where: { key: policiesPageSettingKey },
    update: {
      label: 'Policies And Terms Page',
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
      key: policiesPageSettingKey,
      label: 'Policies And Terms Page',
      group: 'about',
      valueType: SettingValueType.JSON,
      valueJson: config,
      valueString: null,
      isPublic: true,
      updatedById: admin.id,
    },
  });

  revalidatePath('/admin/policies');
  revalidatePath('/about/policies-and-terms');
  revalidatePath('/sitemap.xml');

  return redirectTo(request, '/admin/policies?pageSaved=1');
}
