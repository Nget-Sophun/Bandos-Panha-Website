import { ContentStatus } from '../../../generated/prisma/client';

export const newsCategories = ['news', 'event', 'notice', 'achievement'] as const;

export type NewsCategory = (typeof newsCategories)[number];

export type NewsFormValues = {
  title: string;
  titleKm: string;
  slug: string;
  summary: string;
  summaryKm: string;
  body: string;
  bodyKm: string;
  category: NewsCategory;
  authorName: string;
  department: string;
  eventDate: Date | null;
  featuredImageId: string | null;
  externalImageUrl: string;
  isFeatured: boolean;
  seoTitle: string;
  seoTitleKm: string;
  seoDescription: string;
  seoDescriptionKm: string;
};

export type NewsValidationResult =
  | {
      ok: true;
      values: NewsFormValues;
    }
  | {
      ok: false;
      message: string;
    };

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

function readString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function readNullableDate(formData: FormData, key: string) {
  const value = readString(formData, key);

  if (!value) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return Number.isNaN(date.getTime()) ? null : date;
}

function readCategory(value: string): NewsCategory | null {
  return newsCategories.includes(value as NewsCategory) ? (value as NewsCategory) : null;
}

export function parseNewsFormData(formData: FormData): NewsValidationResult {
  const title = readString(formData, 'title');
  const summary = readString(formData, 'summary');
  const body = readString(formData, 'body');
  const category = readCategory(readString(formData, 'category'));
  const slug = slugify(readString(formData, 'slug') || title);

  if (!title) {
    return { ok: false, message: 'Title is required.' };
  }

  if (!slug) {
    return { ok: false, message: 'Slug is required.' };
  }

  if (!summary) {
    return { ok: false, message: 'Summary is required.' };
  }

  if (!body) {
    return { ok: false, message: 'Body content is required.' };
  }

  if (!category) {
    return { ok: false, message: 'Category is required.' };
  }

  return {
    ok: true,
    values: {
      title,
      titleKm: readString(formData, 'titleKm'),
      slug,
      summary,
      summaryKm: readString(formData, 'summaryKm'),
      body,
      bodyKm: readString(formData, 'bodyKm'),
      category,
      authorName: readString(formData, 'authorName'),
      department: readString(formData, 'department'),
      eventDate: readNullableDate(formData, 'eventDate'),
      featuredImageId: readString(formData, 'featuredImageId') || null,
      externalImageUrl: readString(formData, 'externalImageUrl'),
      isFeatured: formData.get('isFeatured') === 'on',
      seoTitle: readString(formData, 'seoTitle'),
      seoTitleKm: readString(formData, 'seoTitleKm'),
      seoDescription: readString(formData, 'seoDescription'),
      seoDescriptionKm: readString(formData, 'seoDescriptionKm'),
    },
  };
}

export function toNewsBodyJson(body: string) {
  return {
    format: 'plain_text',
    text: body,
  };
}

export function bodyJsonToText(body: unknown) {
  if (body && typeof body === 'object' && 'text' in body) {
    const text = (body as { text?: unknown }).text;
    return typeof text === 'string' ? text : '';
  }

  return '';
}

export function localizedText(input: { en: string; km?: string | null }, locale: 'en' | 'km') {
  if (locale === 'km' && input.km?.trim()) {
    return input.km;
  }

  return input.en;
}

export function canPublishNewsRecord(input: {
  title: string;
  slug: string;
  summary: string;
  body: unknown;
}) {
  return Boolean(input.title && input.slug && input.summary && bodyJsonToText(input.body));
}

export function nextStatusLabel(status: ContentStatus) {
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
