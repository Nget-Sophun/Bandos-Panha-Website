import { SettingValueType } from '../../../generated/prisma/client';
import { defaultKhmerTranslations, normalizeTranslationKey } from '@/i18n/public-site-translations';
import { defaultAboutPageContent } from '@/lib/about-content/about-page-content';
import { prisma } from '@/lib/db';
import { defaultHomePageContent } from '@/lib/home-content/home-page-content';

export const khmerTranslationsSettingKey = 'i18n.khmer_translations';

export type PublicTranslationEntry = {
  english: string;
  khmer: string;
  sources: string[];
  path: string[];
};

type TranslationCollectorEntry = {
  sources: Set<string>;
  paths: Set<string>;
};

type TranslationCollector = Map<string, TranslationCollectorEntry>;

function addText(collector: TranslationCollector, value: unknown, source: string, path: string[] = []) {
  if (typeof value !== 'string') {
    return;
  }

  const text = normalizeTranslationKey(value);

  if (!isTranslatableText(text)) {
    return;
  }

  const entry = collector.get(text) ?? { sources: new Set<string>(), paths: new Set<string>() };
  entry.sources.add(source);
  entry.paths.add(path.join('.'));
  collector.set(text, entry);
}

function collectFromValue(collector: TranslationCollector, value: unknown, source: string, keyName = '', path: string[] = []) {
  if (typeof value === 'string') {
    if (!shouldSkipJsonKey(keyName)) {
      addText(collector, value, source, path);
    }

    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      const arraySegment = keyName ? `${keyName}[${index + 1}]` : `item[${index + 1}]`;
      collectFromValue(collector, item, source, keyName, [...path, arraySegment]);
    });
    return;
  }

  if (!value || typeof value !== 'object') {
    return;
  }

  Object.entries(value as Record<string, unknown>).forEach(([key, item]) => {
    collectFromValue(collector, item, source, key, [...path, key]);
  });
}

function shouldSkipJsonKey(key: string) {
  const normalizedKey = key.toLowerCase();

  return (
    normalizedKey === 'id' ||
    normalizedKey === 'alt' ||
    normalizedKey === 'alttext' ||
    normalizedKey.endsWith('id') ||
    normalizedKey.includes('url') ||
    normalizedKey.includes('slug') ||
    normalizedKey.includes('color') ||
    normalizedKey.includes('displayname') ||
    normalizedKey.includes('filename') ||
    normalizedKey.includes('iconkey') ||
    normalizedKey.includes('media') ||
    normalizedKey.includes('mime') ||
    normalizedKey.includes('storage') ||
    normalizedKey === 'overlay' ||
    normalizedKey === 'format' ||
    normalizedKey === 'role' ||
    normalizedKey === 'status'
  );
}

function isTranslatableText(text: string) {
  if (text.length < 2 || text.length > 700) {
    return false;
  }

  if (/^https?:\/\//i.test(text) || text.startsWith('/') || text.includes('@')) {
    return false;
  }

  if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/i.test(text)) {
    return false;
  }

  if (/^(DRAFT|REVIEW|PUBLISHED|ARCHIVED|APPROVED)$/i.test(text)) {
    return false;
  }

  return /[A-Za-z\u1780-\u17ff]/.test(text);
}

function addStaticPublicText(collector: TranslationCollector) {
  Object.keys(defaultKhmerTranslations).forEach((text) => addText(collector, text, 'Public UI'));
  collectFromValue(collector, defaultHomePageContent, 'Home page defaults');
  collectFromValue(collector, defaultAboutPageContent, 'About page defaults');
}

function translationRecordFromJson(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>)
      .filter((entry): entry is [string, string] => typeof entry[1] === 'string')
      .map(([key, value]) => [normalizeTranslationKey(key), value]),
  );
}

export async function getSavedKhmerTranslations() {
  const setting = await prisma.siteSetting.findUnique({
    where: { key: khmerTranslationsSettingKey },
    select: { valueJson: true },
  });

  return translationRecordFromJson(setting?.valueJson);
}

export async function collectAdminTranslationEntries(source: string, value: unknown): Promise<PublicTranslationEntry[]> {
  const collector: TranslationCollector = new Map();
  collectFromValue(collector, value, source);

  const savedTranslations = await getSavedKhmerTranslations();

  return Array.from(collector.entries())
    .map(([english, entry]) => ({
      english,
      khmer: savedTranslations[english] ?? english,
      sources: Array.from(entry.sources).sort(),
      path: Array.from(entry.paths)[0]?.split('.').filter(Boolean) ?? [],
    }));
}

export async function collectPublicTranslationEntries(): Promise<PublicTranslationEntry[]> {
  const collector: TranslationCollector = new Map();
  addStaticPublicText(collector);

  const [
    siteSettings,
    homeSetting,
    aboutSetting,
    campuses,
    programs,
    programSections,
    admissionPages,
    admissionSteps,
    admissionDocuments,
    tuitionVersions,
    tuitionRows,
    tuitionIncidentalFees,
    newsArticles,
    calendarEvents,
    staffProfiles,
    awards,
    policies,
    faqs,
  ] = await Promise.all([
    prisma.siteSetting.findMany({
      where: { isPublic: true, key: { not: khmerTranslationsSettingKey } },
      select: { label: true, valueString: true, valueJson: true },
    }),
    prisma.siteSetting.findUnique({ where: { key: 'home.page' }, select: { valueJson: true } }),
    prisma.siteSetting.findUnique({ where: { key: 'about.bandos_panha_page' }, select: { valueJson: true } }),
    prisma.campus.findMany({
      select: { name: true, label: true, summary: true, description: true, address: true, city: true, province: true, hours: true, quickFacts: true, facilities: true },
    }),
    prisma.program.findMany({
      select: {
        name: true,
        label: true,
        summary: true,
        overview: true,
        ageRange: true,
        gradeRange: true,
        standards: true,
        learningApproach: true,
        benefits: true,
        curriculumHighlights: true,
        ctaText: true,
      },
    }),
    prisma.programSection.findMany({ select: { title: true, subtitle: true, body: true } }),
    prisma.admissionPage.findMany({ select: { title: true, intro: true, assessmentInfo: true, eligibility: true, campusSelectionCopy: true, contactInfo: true, ctaText: true } }),
    prisma.admissionStep.findMany({ select: { title: true, description: true } }),
    prisma.admissionRequiredDocument.findMany({ select: { title: true, description: true } }),
    prisma.tuitionVersion.findMany({ select: { academicYear: true, title: true, intro: true, paymentTerms: true, discountNotes: true, policyNotes: true, contactInfo: true } }),
    prisma.tuitionFeeRow.findMany({ select: { levelName: true, currency: true, billingPeriod: true, notes: true } }),
    prisma.tuitionIncidentalFee.findMany({ select: { title: true, description: true, currency: true, frequency: true } }),
    prisma.newsArticle.findMany({ select: { title: true, summary: true, body: true, category: true, authorName: true, department: true, seoTitle: true, seoDescription: true } }),
    prisma.calendarEvent.findMany({ select: { title: true, description: true, location: true, category: true, audience: true, academicYear: true } }),
    prisma.staffProfile.findMany({ select: { name: true, title: true, department: true, staffGroup: true, bio: true, quote: true, office: true } }),
    prisma.award.findMany({ select: { title: true, issuer: true, awardType: true, description: true } }),
    prisma.policy.findMany({ select: { title: true, policyType: true, summary: true, body: true, versionLabel: true } }),
    prisma.faq.findMany({ select: { question: true, answer: true } }),
  ]);

  siteSettings.forEach((setting) => {
    addText(collector, setting.label, 'Site settings');
    addText(collector, setting.valueString, 'Site settings');
    collectFromValue(collector, setting.valueJson, 'Site settings');
  });
  collectFromValue(collector, homeSetting?.valueJson, 'Home page');
  collectFromValue(collector, aboutSetting?.valueJson, 'About Bandos Panha page');

  [
    ['Campuses', campuses],
    ['Programs', programs],
    ['Program sections', programSections],
    ['Admission pages', admissionPages],
    ['Admission steps', admissionSteps],
    ['Admission documents', admissionDocuments],
    ['Tuition pages', tuitionVersions],
    ['Tuition rows', tuitionRows],
    ['Tuition incidental fees', tuitionIncidentalFees],
    ['News', newsArticles],
    ['Calendar', calendarEvents],
    ['Staff', staffProfiles],
    ['Awards', awards],
    ['Policies', policies],
    ['FAQs', faqs],
  ].forEach(([source, records]) => {
    (records as unknown[]).forEach((record) => collectFromValue(collector, record, source as string));
  });

  const savedTranslations = await getSavedKhmerTranslations();

  return Array.from(collector.entries())
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([english, entry]) => ({
      english,
      khmer: savedTranslations[english] ?? english,
      sources: Array.from(entry.sources).sort(),
      path: Array.from(entry.paths)[0]?.split('.').filter(Boolean) ?? [],
    }));
}

export async function saveKhmerTranslations(input: { translations: Record<string, string>; adminId: string }) {
  return prisma.siteSetting.upsert({
    where: { key: khmerTranslationsSettingKey },
    update: {
      label: 'Khmer Translations',
      group: 'i18n',
      valueType: SettingValueType.JSON,
      valueString: null,
      valueNumber: null,
      valueBoolean: null,
      valueJson: input.translations,
      mediaId: null,
      isPublic: true,
      updatedById: input.adminId,
    },
    create: {
      key: khmerTranslationsSettingKey,
      label: 'Khmer Translations',
      group: 'i18n',
      valueType: SettingValueType.JSON,
      valueJson: input.translations,
      valueString: null,
      isPublic: true,
      updatedById: input.adminId,
    },
  });
}

export async function saveKhmerTranslationUpdates(input: {
  translations: Record<string, string>;
  adminId: string;
}) {
  const currentTranslations = await getSavedKhmerTranslations();

  return saveKhmerTranslations({
    adminId: input.adminId,
    translations: {
      ...currentTranslations,
      ...Object.fromEntries(
        Object.entries(input.translations).map(([english, khmer]) => [
          normalizeTranslationKey(english),
          khmer.trim() || normalizeTranslationKey(english),
        ]),
      ),
    },
  });
}
