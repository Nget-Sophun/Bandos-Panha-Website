import { ContentStatus } from '../../../generated/prisma/client';
import { slugify } from '@/lib/news';

export const calendarCategories = ['academic', 'holiday', 'admission', 'event', 'notice'] as const;
export const calendarAudiences = ['all', 'students', 'parents', 'staff', 'prospective_families'] as const;

export type CalendarCategory = (typeof calendarCategories)[number];
export type CalendarAudience = (typeof calendarAudiences)[number];

export type CalendarFormValues = {
  title: string;
  slug: string;
  description: string;
  startDate: Date;
  endDate: Date | null;
  startTime: Date | null;
  endTime: Date | null;
  location: string;
  category: CalendarCategory;
  audience: CalendarAudience;
  academicYear: string;
  isAllDay: boolean;
  isFeatured: boolean;
};

export type CalendarValidationResult =
  | {
      ok: true;
      values: CalendarFormValues;
    }
  | {
      ok: false;
      message: string;
    };

function readString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function readRequiredDate(formData: FormData, key: string) {
  const value = readString(formData, key);

  if (!value) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return Number.isNaN(date.getTime()) ? null : date;
}

function readNullableDate(formData: FormData, key: string) {
  const value = readString(formData, key);

  if (!value) {
    return null;
  }

  return readRequiredDate(formData, key);
}

function readNullableTime(formData: FormData, key: string) {
  const value = readString(formData, key);

  if (!value) {
    return null;
  }

  const date = new Date(`1970-01-01T${value}:00.000Z`);

  return Number.isNaN(date.getTime()) ? null : date;
}

function readCategory(value: string): CalendarCategory | null {
  return calendarCategories.includes(value as CalendarCategory) ? (value as CalendarCategory) : null;
}

function readAudience(value: string): CalendarAudience | null {
  return calendarAudiences.includes(value as CalendarAudience) ? (value as CalendarAudience) : null;
}

export function parseCalendarFormData(formData: FormData): CalendarValidationResult {
  const title = readString(formData, 'title');
  const slug = slugify(readString(formData, 'slug') || title);
  const startDate = readRequiredDate(formData, 'startDate');
  const endDate = readNullableDate(formData, 'endDate');
  const category = readCategory(readString(formData, 'category'));
  const audience = readAudience(readString(formData, 'audience'));
  const isAllDay = formData.get('isAllDay') === 'on';
  const startTime = isAllDay ? null : readNullableTime(formData, 'startTime');
  const endTime = isAllDay ? null : readNullableTime(formData, 'endTime');

  if (!title) {
    return { ok: false, message: 'Title is required.' };
  }

  if (!slug) {
    return { ok: false, message: 'Slug is required.' };
  }

  if (!startDate) {
    return { ok: false, message: 'Start date is required.' };
  }

  if (endDate && endDate < startDate) {
    return { ok: false, message: 'End date must be on or after the start date.' };
  }

  if (!category) {
    return { ok: false, message: 'Category is required.' };
  }

  if (!audience) {
    return { ok: false, message: 'Audience is required.' };
  }

  return {
    ok: true,
    values: {
      title,
      slug,
      description: readString(formData, 'description'),
      startDate,
      endDate,
      startTime,
      endTime,
      location: readString(formData, 'location'),
      category,
      audience,
      academicYear: readString(formData, 'academicYear'),
      isAllDay,
      isFeatured: formData.get('isFeatured') === 'on',
    },
  };
}

export function canPublishCalendarEvent(input: {
  title: string;
  slug: string | null;
  startDate: Date | null;
  endDate?: Date | null;
  category: string | null;
  audience: string | null;
}) {
  return Boolean(
    input.title &&
      input.slug &&
      input.startDate &&
      (!input.endDate || input.endDate >= input.startDate) &&
      input.category &&
      input.audience,
  );
}

export function calendarStatusLabel(status: ContentStatus) {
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
