import { ContentStatus } from '../../../generated/prisma/client';
import { slugify } from '@/lib/news';

export type CampusHighlight = {
  title: string;
  description: string;
  iconKey: string;
};

export const campusHighlightIconOptions = [
  { key: 'shield', label: 'Shield' },
  { key: 'apple', label: 'Apple' },
  { key: 'music', label: 'Music' },
  { key: 'activity', label: 'Activity' },
  { key: 'book', label: 'Book' },
  { key: 'lab', label: 'Lab' },
  { key: 'users', label: 'Users' },
  { key: 'star', label: 'Star' },
] as const;

export const defaultCampusHighlights: CampusHighlight[] = [
  {
    title: 'Safe Campus',
    description: 'Visitor protocols and student-care routines.',
    iconKey: 'shield',
  },
  {
    title: 'Nutrition',
    description: 'Campus-level care for healthy school days.',
    iconKey: 'apple',
  },
  {
    title: 'Arts',
    description: 'Spaces for creative practice and performance.',
    iconKey: 'music',
  },
  {
    title: 'Activities',
    description: 'Movement, teamwork, and school life.',
    iconKey: 'activity',
  },
];

export type CampusFormValues = {
  name: string;
  slug: string;
  campusNumber: number | null;
  label: string;
  summary: string;
  description: string;
  address: string;
  city: string;
  province: string;
  mapUrl: string;
  phone: string;
  email: string;
  hours: string;
  badge: string;
  capacity: string;
  grades: string;
  labs: string;
  resources: string;
  focus: string;
  highlights: CampusHighlight[];
  facilities: string[];
  featuredImageId: string | null;
  externalFeaturedImageUrl: string;
  galleryMediaIds: string[];
  externalGalleryImageUrls: string[];
  programIds: string[];
  sortOrder: number;
};

export type CampusValidationResult =
  | {
      ok: true;
      values: CampusFormValues;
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

function readStringFields(formData: FormData, key: string) {
  return formData
    .getAll(key)
    .filter((value): value is string => typeof value === 'string')
    .map((value) => value.trim());
}

function readLines(formData: FormData, key: string) {
  return readString(formData, key)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function readNullableNumber(formData: FormData, key: string) {
  const value = readString(formData, key);

  if (!value) {
    return null;
  }

  const numberValue = Number(value);

  return Number.isInteger(numberValue) && numberValue > 0 ? numberValue : null;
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
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function isValidOptionalEmail(value: string) {
  return !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isKnownHighlightIcon(value: string) {
  return campusHighlightIconOptions.some((option) => option.key === value);
}

function readCampusHighlights(formData: FormData):
  | {
      ok: true;
      highlights: CampusHighlight[];
    }
  | {
      ok: false;
      message: string;
    } {
  const titles = readStringFields(formData, 'highlightTitle');
  const descriptions = readStringFields(formData, 'highlightDescription');
  const iconKeys = readStringFields(formData, 'highlightIconKey');
  const rowCount = Math.max(titles.length, descriptions.length, iconKeys.length);

  if (rowCount === 0) {
    return { ok: true, highlights: defaultCampusHighlights };
  }

  const highlights: CampusHighlight[] = [];

  for (let index = 0; index < rowCount; index += 1) {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';
    const iconKey = iconKeys[index] ?? defaultCampusHighlights[index]?.iconKey ?? 'star';

    if (!title && !description) {
      continue;
    }

    if (!title || !description) {
      return { ok: false, message: 'Campus highlights require both a title and description.' };
    }

    highlights.push({
      title,
      description,
      iconKey: isKnownHighlightIcon(iconKey) ? iconKey : 'star',
    });
  }

  return { ok: true, highlights: highlights.length > 0 ? highlights : defaultCampusHighlights };
}

export function parseCampusFormData(formData: FormData): CampusValidationResult {
  const name = readString(formData, 'name');
  const slug = slugify(readString(formData, 'slug') || name);
  const summary = readString(formData, 'summary');
  const address = readString(formData, 'address');
  const city = readString(formData, 'city');
  const mapUrl = readString(formData, 'mapUrl');
  const email = readString(formData, 'email');
  const externalFeaturedImageUrl = readString(formData, 'externalFeaturedImageUrl');
  const externalGalleryImageUrls = readLines(formData, 'externalGalleryImageUrls');
  const parsedHighlights = readCampusHighlights(formData);

  if (!name) {
    return { ok: false, message: 'Campus name is required.' };
  }

  if (!slug) {
    return { ok: false, message: 'Slug is required.' };
  }

  if (!summary) {
    return { ok: false, message: 'Summary is required.' };
  }

  if (!address) {
    return { ok: false, message: 'Address is required.' };
  }

  if (!city) {
    return { ok: false, message: 'City is required.' };
  }

  if (!isValidOptionalUrl(mapUrl)) {
    return { ok: false, message: 'Map URL must be a valid http or https URL.' };
  }

  if (!isValidOptionalUrl(externalFeaturedImageUrl)) {
    return { ok: false, message: 'Featured image URL must be a valid http or https URL.' };
  }

  if (externalGalleryImageUrls.some((url) => !isValidOptionalUrl(url))) {
    return { ok: false, message: 'Gallery image URLs must be valid http or https URLs.' };
  }

  if (!isValidOptionalEmail(email)) {
    return { ok: false, message: 'Email must be a valid email address.' };
  }

  if (!parsedHighlights.ok) {
    return parsedHighlights;
  }

  return {
    ok: true,
    values: {
      name,
      slug,
      campusNumber: readNullableNumber(formData, 'campusNumber'),
      label: readString(formData, 'label'),
      summary,
      description: readString(formData, 'description'),
      address,
      city,
      province: readString(formData, 'province'),
      mapUrl,
      phone: readString(formData, 'phone'),
      email,
      hours: readString(formData, 'hours'),
      badge: readString(formData, 'badge'),
      capacity: readString(formData, 'capacity'),
      grades: readString(formData, 'grades'),
      labs: readString(formData, 'labs'),
      resources: readString(formData, 'resources'),
      focus: readString(formData, 'focus'),
      highlights: parsedHighlights.highlights,
      facilities: readLines(formData, 'facilities'),
      featuredImageId: readString(formData, 'featuredImageId') || null,
      externalFeaturedImageUrl,
      galleryMediaIds: readStringList(formData, 'galleryMediaIds'),
      externalGalleryImageUrls,
      programIds: readStringList(formData, 'programIds'),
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

export function quickFactFromJson(value: unknown, key: string) {
  if (value && typeof value === 'object' && key in value) {
    const item = (value as Record<string, unknown>)[key];
    return typeof item === 'string' ? item : '';
  }

  return '';
}

export function facilitiesFromJson(value: unknown) {
  if (value && typeof value === 'object' && 'items' in value) {
    const items = (value as { items?: unknown }).items;
    return Array.isArray(items) ? items.filter((item): item is string => typeof item === 'string') : [];
  }

  return [];
}

export function campusHighlightsFromJson(value: unknown) {
  if (!value || typeof value !== 'object' || !('highlights' in value)) {
    return defaultCampusHighlights;
  }

  const highlights = (value as { highlights?: unknown }).highlights;

  if (!Array.isArray(highlights)) {
    return defaultCampusHighlights;
  }

  const normalized = highlights
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const record = item as Record<string, unknown>;
      const title = typeof record.title === 'string' ? record.title.trim() : '';
      const description = typeof record.description === 'string' ? record.description.trim() : '';
      const iconKey = typeof record.iconKey === 'string' && isKnownHighlightIcon(record.iconKey)
        ? record.iconKey
        : 'star';

      return title && description ? { title, description, iconKey } : null;
    })
    .filter((item): item is CampusHighlight => Boolean(item));

  return normalized.length > 0 ? normalized : defaultCampusHighlights;
}

export function canPublishCampusRecord(input: {
  name: string;
  slug: string;
  summary: string;
  address: string;
  city: string | null;
}) {
  return Boolean(input.name && input.slug && input.summary && input.address && input.city);
}

export function campusStatusLabel(status: ContentStatus) {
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
