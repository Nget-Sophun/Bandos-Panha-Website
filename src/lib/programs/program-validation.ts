import { ContentStatus } from '../../../generated/prisma/client';
import { slugify } from '@/lib/news';

export type ProgramLevelValue = {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imageUrl: string;
  imageId: string | null;
};

export type ProgramCardValue = {
  title: string;
  description: string;
  imageUrl: string;
  imageId: string | null;
};

export type ProgramMilestoneValue = {
  label: string;
  title: string;
  description: string;
};

export type ProgramTextItemValue = {
  title: string;
  description: string;
};

export type ProgramGalleryImageValue = {
  imageUrl: string;
  imageId: string | null;
};

export type ProgramFormValues = {
  name: string;
  slug: string;
  label: string;
  summary: string;
  overview: string;
  ageRange: string;
  gradeRange: string;
  overviewImageUrl: string;
  overviewImageId: string | null;
  curriculumHighlights: ProgramCardValue[];
  benefits: ProgramTextItemValue[];
  standards: ProgramTextItemValue[];
  learningApproachDescription: string;
  learningApproachImageUrl: string;
  learningApproachImageId: string | null;
  learningApproachHighlights: ProgramTextItemValue[];
  milestones: ProgramMilestoneValue[];
  galleryImages: ProgramGalleryImageValue[];
  ctaText: string;
  ctaUrl: string;
  featuredImageId: string | null;
  brochureMediaId: string | null;
  externalFeaturedImageUrl: string;
  campusIds: string[];
  levels: ProgramLevelValue[];
  sortOrder: number;
};

export type ProgramValidationResult =
  | {
      ok: true;
      values: ProgramFormValues;
    }
  | {
      ok: false;
      message: string;
    };

function readString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function readStringList(formData: FormData, key: string) {
  return formData
    .getAll(key)
    .filter((value): value is string => typeof value === 'string')
    .map((value) => value.trim())
    .filter(Boolean);
}

function readStringListPreserveEmpty(formData: FormData, key: string) {
  return formData.getAll(key).map((value) => (typeof value === 'string' ? value.trim() : ''));
}

function readLines(formData: FormData, key: string) {
  return readString(formData, key)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function readNullableId(formData: FormData, key: string) {
  return readString(formData, key) || null;
}

function readLevels(formData: FormData) {
  return readLines(formData, 'levels')
    .map((line) => {
      const [title = '', subtitle = '', description = '', features = '', imageUrl = ''] = line
        .split('|')
        .map((part) => part.trim());

      return {
        title,
        subtitle,
        description,
        features: features
          .split(',')
          .map((feature) => feature.trim())
          .filter(Boolean),
        imageUrl,
        imageId: null,
      };
    })
    .filter((level) => level.title && level.description);
}

function readLevelsFields(formData: FormData) {
  const titles = readStringListPreserveEmpty(formData, 'levelTitle');
  const subtitles = readStringListPreserveEmpty(formData, 'levelSubtitle');
  const descriptions = readStringListPreserveEmpty(formData, 'levelDescription');
  const features = readStringListPreserveEmpty(formData, 'levelFeatures');
  const imageUrls = readStringListPreserveEmpty(formData, 'levelImageUrl');
  const imageIds = readStringListPreserveEmpty(formData, 'levelImageId');
  const count = Math.max(titles.length, subtitles.length, descriptions.length, features.length, imageUrls.length, imageIds.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title && description
      ? {
          title,
          subtitle: subtitles[index] ?? '',
          description,
          features: (features[index] ?? '')
            .split(/\r?\n|,/)
            .map((feature) => feature.trim())
            .filter(Boolean),
          imageUrl: imageUrls[index] ?? '',
          imageId: imageIds[index] || null,
        }
      : null;
  }).filter((level): level is ProgramLevelValue => Boolean(level));
}

function readProgramCards(formData: FormData, key: string) {
  return readLines(formData, key)
    .map((line) => {
      const [title = '', description = '', imageUrl = ''] = line
        .split('|')
        .map((part) => part.trim());

      return {
        title,
        description,
        imageUrl,
        imageId: null,
      };
    })
    .filter((item) => item.title && item.description);
}

function readProgramCardsFields(formData: FormData, fieldPrefix: string) {
  const titles = readStringListPreserveEmpty(formData, `${fieldPrefix}Title`);
  const descriptions = readStringListPreserveEmpty(formData, `${fieldPrefix}Description`);
  const imageUrls = readStringListPreserveEmpty(formData, `${fieldPrefix}ImageUrl`);
  const imageIds = readStringListPreserveEmpty(formData, `${fieldPrefix}ImageId`);
  const count = Math.max(titles.length, descriptions.length, imageUrls.length, imageIds.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title && description
      ? {
          title,
          description,
          imageUrl: imageUrls[index] ?? '',
          imageId: imageIds[index] || null,
        }
      : null;
  }).filter((item): item is ProgramCardValue => Boolean(item));
}

function readTextItems(formData: FormData, key: string) {
  return readLines(formData, key)
    .map((line) => {
      const [title = '', description = ''] = line
        .split('|')
        .map((part) => part.trim());

      return {
        title,
        description,
      };
    })
    .filter((item) => item.title && item.description);
}

function readTextItemsFields(formData: FormData, fieldPrefix: string) {
  const titles = readStringListPreserveEmpty(formData, `${fieldPrefix}Title`);
  const descriptions = readStringListPreserveEmpty(formData, `${fieldPrefix}Description`);
  const count = Math.max(titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title && description
      ? {
          title,
          description,
        }
      : null;
  }).filter((item): item is ProgramTextItemValue => Boolean(item));
}

function readMilestones(formData: FormData) {
  return readLines(formData, 'milestones')
    .map((line) => {
      const [label = '', title = '', description = ''] = line
        .split('|')
        .map((part) => part.trim());

      return {
        label,
        title,
        description,
      };
    })
    .filter((item) => item.label && item.title && item.description);
}

function readMilestonesFields(formData: FormData) {
  const labels = readStringListPreserveEmpty(formData, 'milestoneLabel');
  const titles = readStringListPreserveEmpty(formData, 'milestoneTitle');
  const descriptions = readStringListPreserveEmpty(formData, 'milestoneDescription');
  const count = Math.max(labels.length, titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const label = labels[index] ?? '';
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return label && title && description
      ? {
          label,
          title,
          description,
        }
      : null;
  }).filter((item): item is ProgramMilestoneValue => Boolean(item));
}

function readGalleryImages(formData: FormData) {
  return readString(formData, 'galleryImagesMode') === 'fields'
    ? (() => {
        const imageUrls = readStringListPreserveEmpty(formData, 'galleryImageUrl');
        const imageIds = readStringListPreserveEmpty(formData, 'galleryImageId');
        const count = Math.max(imageUrls.length, imageIds.length);

        return Array.from({ length: count }, (_, index) => ({
          imageUrl: imageUrls[index] ?? '',
          imageId: imageIds[index] || null,
        })).filter((item) => item.imageUrl || item.imageId);
      })()
    : readLines(formData, 'galleryImages').map((imageUrl) => ({
        imageUrl,
        imageId: null,
      }));
}

function readSortOrder(formData: FormData) {
  const value = readString(formData, 'sortOrder');
  const numberValue = Number(value);

  return Number.isInteger(numberValue) ? numberValue : 0;
}

function isValidOptionalUrl(value: string) {
  if (!value) {
    return true;
  }

  try {
    const url = new URL(value, 'http://localhost');
    return url.protocol === 'http:' || url.protocol === 'https:' || value.startsWith('/');
  } catch {
    return false;
  }
}

export function parseProgramFormData(formData: FormData): ProgramValidationResult {
  const name = readString(formData, 'name');
  const slug = slugify(readString(formData, 'slug') || name);
  const summary = readString(formData, 'summary');
  const ctaUrl = readString(formData, 'ctaUrl');
  const externalFeaturedImageUrl = readString(formData, 'externalFeaturedImageUrl');

  if (!name) {
    return { ok: false, message: 'Program name is required.' };
  }

  if (!slug) {
    return { ok: false, message: 'Slug is required.' };
  }

  if (!summary) {
    return { ok: false, message: 'Summary is required.' };
  }

  if (!isValidOptionalUrl(ctaUrl)) {
    return { ok: false, message: 'CTA URL must be a valid URL or internal path.' };
  }

  if (!isValidOptionalUrl(externalFeaturedImageUrl)) {
    return { ok: false, message: 'Featured image URL must be a valid http or https URL.' };
  }

  return {
    ok: true,
    values: {
      name,
      slug,
      label: readString(formData, 'label'),
      summary,
      overview: readString(formData, 'overview'),
      ageRange: readString(formData, 'ageRange'),
      gradeRange: readString(formData, 'gradeRange'),
      overviewImageUrl: readString(formData, 'overviewImageUrl'),
      overviewImageId: readNullableId(formData, 'overviewImageId'),
      curriculumHighlights: readString(formData, 'curriculumHighlightMode') === 'fields'
        ? readProgramCardsFields(formData, 'curriculumHighlight')
        : readProgramCards(formData, 'curriculumHighlights'),
      benefits: readString(formData, 'benefitMode') === 'fields'
        ? readTextItemsFields(formData, 'benefit')
        : readTextItems(formData, 'benefits'),
      standards: readString(formData, 'standardMode') === 'fields'
        ? readTextItemsFields(formData, 'standard')
        : readTextItems(formData, 'standards'),
      learningApproachDescription: readString(formData, 'learningApproachDescription'),
      learningApproachImageUrl: readString(formData, 'learningApproachImageUrl'),
      learningApproachImageId: readNullableId(formData, 'learningApproachImageId'),
      learningApproachHighlights: readString(formData, 'learningApproachHighlightMode') === 'fields'
        ? readTextItemsFields(formData, 'learningApproachHighlight')
        : readTextItems(formData, 'learningApproachHighlights'),
      milestones: readString(formData, 'milestonesMode') === 'fields'
        ? readMilestonesFields(formData)
        : readMilestones(formData),
      galleryImages: readGalleryImages(formData),
      ctaText: readString(formData, 'ctaText'),
      ctaUrl,
      featuredImageId: readString(formData, 'featuredImageId') || null,
      brochureMediaId: readString(formData, 'brochureMediaId') || null,
      externalFeaturedImageUrl,
      campusIds: readStringList(formData, 'campusIds'),
      levels: readString(formData, 'levelsMode') === 'fields' ? readLevelsFields(formData) : readLevels(formData),
      sortOrder: readSortOrder(formData),
    },
  };
}

export function textFromJson(value: unknown) {
  if (value && typeof value === 'object' && 'text' in value) {
    const text = (value as { text?: unknown }).text;
    return typeof text === 'string' ? text : '';
  }

  return '';
}

export function itemsFromJson(value: unknown) {
  if (value && typeof value === 'object' && 'items' in value) {
    const items = (value as { items?: unknown }).items;
    return Array.isArray(items) ? items.filter((item): item is string => typeof item === 'string') : [];
  }

  return [];
}

export function canPublishProgramRecord(input: {
  name: string;
  slug: string;
  summary: string;
}) {
  return Boolean(input.name && input.slug && input.summary);
}

export function programStatusLabel(status: ContentStatus) {
  switch (status) {
    case ContentStatus.PUBLISHED:
      return 'Published';
    case ContentStatus.REVIEW:
      return 'In Review';
    case ContentStatus.ARCHIVED:
      return 'Archived';
    case ContentStatus.DRAFT:
    default:
      return 'Draft';
  }
}
