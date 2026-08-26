import { ContentStatus, Prisma } from '../../../generated/prisma/client';

export type StaffFormValues = {
  name: string;
  slug: string | null;
  title: string;
  department: string;
  staffGroup: string;
  bio: string;
  quote: string;
  office: string;
  email: string;
  phone: string;
  photoMediaId: string | null;
  campusId: string | null;
  programId: string | null;
  showContact: boolean;
  sortOrder: number;
};

export type AwardFormValues = {
  title: string;
  slug: string | null;
  issuer: string;
  awardType: string;
  awardDate: Date | null;
  year: number | null;
  description: string;
  mediaId: string | null;
  documentMediaId: string | null;
  sortOrder: number;
};

export type PolicyFormValues = {
  title: string;
  slug: string;
  policyType: string;
  summary: string;
  body: string;
  effectiveDate: Date | null;
  versionLabel: string;
  documentMediaId: string | null;
  contactEmail: string;
  contactPhone: string;
  sortOrder: number;
};

export type ValidationResult<T> = { ok: true; values: T } | { ok: false; message: string };

export const policyTypeOptions = [
  { value: 'general_terms', label: 'General Terms' },
  { value: 'academic_policies', label: 'Academic Policies' },
  { value: 'student_conduct', label: 'Student Conduct' },
  { value: 'privacy_policy', label: 'Privacy Policy' },
  { value: 'safety_policy', label: 'Safety Policy' },
  { value: 'admission_terms', label: 'Admission Terms' },
] as const;

export function policyTypeLabel(value: string) {
  return policyTypeOptions.find((option) => option.value === value)?.label ?? value.replace(/_/g, ' ');
}

export function textFromJson(value: unknown) {
  if (!value || typeof value !== 'object') {
    return '';
  }

  const record = value as Record<string, unknown>;
  const text = record.text ?? record.note ?? record.description;

  return typeof text === 'string' ? text : '';
}

export function toTextJson(value: string) {
  return value ? { text: value } : Prisma.JsonNull;
}

export function statusLabel(status: ContentStatus) {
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

export function statusBadgeClassName(status: ContentStatus) {
  switch (status) {
    case ContentStatus.PUBLISHED:
      return 'bg-[#e6f0ea] text-[#00502e]';
    case ContentStatus.REVIEW:
      return 'bg-[#f1e8d0] text-[#765f2d]';
    case ContentStatus.ARCHIVED:
      return 'bg-[#eeeeee] text-[#555555]';
    case ContentStatus.DRAFT:
    default:
      return 'bg-[#edf3ef] text-[#4f6258]';
  }
}

export function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140);
}

function stringValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function nullableId(value: string) {
  return value ? value : null;
}

function boolValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return value === 'on' || value === 'true' || value === '1';
}

function intValue(value: string, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.trunc(number) : fallback;
}

function parseDate(value: string) {
  if (!value) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateForInput(date: Date | null) {
  return date ? date.toISOString().slice(0, 10) : '';
}

export function parseStaffFormData(formData: FormData): ValidationResult<StaffFormValues> {
  const name = stringValue(formData, 'name');
  const title = stringValue(formData, 'title');
  const slug = stringValue(formData, 'slug') || slugify(name);

  if (!name) {
    return { ok: false, message: 'Staff name is required.' };
  }

  if (!title) {
    return { ok: false, message: 'Staff title is required.' };
  }

  return {
    ok: true,
    values: {
      name,
      slug: slug || null,
      title,
      department: stringValue(formData, 'department'),
      staffGroup: stringValue(formData, 'staffGroup') || 'staff',
      bio: stringValue(formData, 'bio'),
      quote: stringValue(formData, 'quote'),
      office: stringValue(formData, 'office'),
      email: stringValue(formData, 'email'),
      phone: stringValue(formData, 'phone'),
      photoMediaId: nullableId(stringValue(formData, 'photoMediaId')),
      campusId: nullableId(stringValue(formData, 'campusId')),
      programId: nullableId(stringValue(formData, 'programId')),
      showContact: boolValue(formData, 'showContact'),
      sortOrder: intValue(stringValue(formData, 'sortOrder')),
    },
  };
}

export function parseAwardFormData(formData: FormData): ValidationResult<AwardFormValues> {
  const title = stringValue(formData, 'title');
  const awardType = stringValue(formData, 'awardType') || 'recognition';
  const awardDateValue = stringValue(formData, 'awardDate');
  const awardDate = parseDate(awardDateValue);
  const year = stringValue(formData, 'year') ? intValue(stringValue(formData, 'year')) : null;
  const slug = stringValue(formData, 'slug') || slugify(title);

  if (!title) {
    return { ok: false, message: 'Award title is required.' };
  }

  if (awardDateValue && !awardDate) {
    return { ok: false, message: 'Award date is invalid.' };
  }

  return {
    ok: true,
    values: {
      title,
      slug: slug || null,
      issuer: stringValue(formData, 'issuer'),
      awardType,
      awardDate,
      year,
      description: stringValue(formData, 'description'),
      mediaId: nullableId(stringValue(formData, 'mediaId')),
      documentMediaId: nullableId(stringValue(formData, 'documentMediaId')),
      sortOrder: intValue(stringValue(formData, 'sortOrder')),
    },
  };
}

export function parsePolicyFormData(formData: FormData): ValidationResult<PolicyFormValues> {
  const title = stringValue(formData, 'title');
  const slug = stringValue(formData, 'slug') || slugify(title);
  const policyType = stringValue(formData, 'policyType') || 'general_terms';
  const effectiveDateValue = stringValue(formData, 'effectiveDate');
  const effectiveDate = parseDate(effectiveDateValue);

  if (!title) {
    return { ok: false, message: 'Policy title is required.' };
  }

  if (!slug) {
    return { ok: false, message: 'Policy slug is required.' };
  }

  if (effectiveDateValue && !effectiveDate) {
    return { ok: false, message: 'Effective date is invalid.' };
  }

  return {
    ok: true,
    values: {
      title,
      slug,
      policyType,
      summary: stringValue(formData, 'summary'),
      body: stringValue(formData, 'body'),
      effectiveDate,
      versionLabel: stringValue(formData, 'versionLabel'),
      documentMediaId: nullableId(stringValue(formData, 'documentMediaId')),
      contactEmail: stringValue(formData, 'contactEmail'),
      contactPhone: stringValue(formData, 'contactPhone'),
      sortOrder: intValue(stringValue(formData, 'sortOrder')),
    },
  };
}

export function canPublishStaffRecord(input: { name: string; title: string }) {
  return Boolean(input.name && input.title);
}

export function canPublishAwardRecord(input: { title: string; awardType: string }) {
  return Boolean(input.title && input.awardType);
}

export function canPublishPolicyRecord(input: { title: string; slug: string; body?: unknown; summary?: string | null }) {
  return Boolean(input.title && input.slug && (input.summary || textFromJson(input.body)));
}
