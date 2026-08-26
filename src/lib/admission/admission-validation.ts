import { ContentStatus } from '../../../generated/prisma/client';

export type AdmissionStepValue = {
  stepNumber: number;
  title: string;
  description: string;
  iconKey: string;
};

export type AdmissionDocumentValue = {
  title: string;
  description: string;
  isRequired: boolean;
};

export type AdmissionFaqValue = {
  question: string;
  answer: string;
};

export type AdmissionFormValues = {
  title: string;
  intro: string;
  assessmentInfo: string;
  eligibility: string[];
  campusSelectionCopy: string;
  contactPhone: string;
  contactEmail: string;
  contactHours: string;
  ctaText: string;
  ctaUrl: string;
  featuredImageId: string | null;
  effectiveDate: Date | null;
  steps: AdmissionStepValue[];
  requiredDocuments: AdmissionDocumentValue[];
  faqs: AdmissionFaqValue[];
};

export type AdmissionValidationResult =
  | { ok: true; values: AdmissionFormValues }
  | { ok: false; message: string };

export function textFromJson(value: unknown) {
  if (!value || typeof value !== 'object') {
    return '';
  }

  const record = value as Record<string, unknown>;
  const text = record.text ?? record.note ?? record.description;

  return typeof text === 'string' ? text : '';
}

export function itemsFromJson(value: unknown) {
  if (!value || typeof value !== 'object') {
    return [];
  }

  const record = value as Record<string, unknown>;
  const items = record.items ?? record.options;

  return Array.isArray(items) ? items.filter((item): item is string => typeof item === 'string') : [];
}

export function contactValue(value: unknown, key: 'phone' | 'email' | 'hours') {
  if (!value || typeof value !== 'object') {
    return '';
  }

  const item = (value as Record<string, unknown>)[key];
  return typeof item === 'string' ? item : '';
}

function stringValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function stringArrayPreserveEmpty(formData: FormData, key: string) {
  return formData.getAll(key).map((value) => (typeof value === 'string' ? value.trim() : ''));
}

function nullableId(value: string) {
  return value ? value : null;
}

function parseDate(value: string) {
  if (!value) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function splitLines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseBoolean(value: string) {
  return ['1', 'true', 'yes', 'required'].includes(value.trim().toLowerCase());
}

function parseSteps(value: string): AdmissionStepValue[] {
  return splitLines(value).map((line, index) => {
    const parts = line.split('|').map((part) => part.trim());
    const startsWithNumber = parts.length >= 3 && /^\d+$/.test(parts[0] ?? '');

    return {
      stepNumber: startsWithNumber ? Number(parts[0]) : index + 1,
      title: startsWithNumber ? parts[1] ?? '' : parts[0] ?? '',
      description: startsWithNumber ? parts[2] ?? '' : parts[1] ?? '',
      iconKey: startsWithNumber ? parts[3] ?? '' : parts[2] ?? '',
    };
  });
}

function mediaIconKey(mediaId: string, fallbackIconKey: string) {
  return mediaId ? `media:${mediaId}` : fallbackIconKey;
}

function parseStepFields(formData: FormData): AdmissionStepValue[] {
  const numbers = stringArrayPreserveEmpty(formData, 'stepNumber');
  const titles = stringArrayPreserveEmpty(formData, 'stepTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'stepDescription');
  const iconKeys = stringArrayPreserveEmpty(formData, 'stepIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'stepIconMediaId');
  const count = Math.max(numbers.length, titles.length, descriptions.length, iconKeys.length, iconMediaIds.length);

  return Array.from({ length: count }, (_, index) => {
    const stepNumber = Number(numbers[index] || index + 1);

    return {
      stepNumber: Number.isFinite(stepNumber) && stepNumber > 0 ? stepNumber : index + 1,
      title: titles[index] ?? '',
      description: descriptions[index] ?? '',
      iconKey: mediaIconKey(iconMediaIds[index] ?? '', iconKeys[index] ?? ''),
    };
  });
}

function parseDocuments(value: string): AdmissionDocumentValue[] {
  return splitLines(value).map((line) => {
    const [title = '', description = '', required = 'required'] = line.split('|').map((part) => part.trim());

    return {
      title,
      description,
      isRequired: parseBoolean(required),
    };
  });
}

function parseDocumentFields(formData: FormData): AdmissionDocumentValue[] {
  const titles = stringArrayPreserveEmpty(formData, 'documentTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'documentDescription');
  const requiredValues = stringArrayPreserveEmpty(formData, 'documentRequirement');
  const count = Math.max(titles.length, descriptions.length, requiredValues.length);

  return Array.from({ length: count }, (_, index) => ({
    title: titles[index] ?? '',
    description: descriptions[index] ?? '',
    isRequired: parseBoolean(requiredValues[index] ?? 'required'),
  }));
}

function parseFaqs(value: string): AdmissionFaqValue[] {
  return splitLines(value).map((line) => {
    const [question = '', answer = ''] = line.split('|').map((part) => part.trim());

    return {
      question,
      answer,
    };
  });
}

function parseFaqFields(formData: FormData): AdmissionFaqValue[] {
  const questions = stringArrayPreserveEmpty(formData, 'faqQuestion');
  const answers = stringArrayPreserveEmpty(formData, 'faqAnswer');
  const count = Math.max(questions.length, answers.length);

  return Array.from({ length: count }, (_, index) => ({
    question: questions[index] ?? '',
    answer: answers[index] ?? '',
  }));
}

function validateUrl(value: string) {
  return !value || value.startsWith('/') || value.startsWith('http://') || value.startsWith('https://');
}

export function parseAdmissionFormData(formData: FormData): AdmissionValidationResult {
  const title = stringValue(formData, 'title');
  const intro = stringValue(formData, 'intro');
  const ctaUrl = stringValue(formData, 'ctaUrl');
  const steps = stringValue(formData, 'stepsMode') === 'fields'
    ? parseStepFields(formData)
    : parseSteps(stringValue(formData, 'steps'));
  const requiredDocuments = stringValue(formData, 'documentsMode') === 'fields'
    ? parseDocumentFields(formData)
    : parseDocuments(stringValue(formData, 'requiredDocuments'));
  const faqs = stringValue(formData, 'faqsMode') === 'fields'
    ? parseFaqFields(formData)
    : parseFaqs(stringValue(formData, 'faqs'));
  const effectiveDateValue = stringValue(formData, 'effectiveDate');
  const effectiveDate = parseDate(effectiveDateValue);

  if (!title) {
    return { ok: false, message: 'Admission title is required.' };
  }

  if (!intro) {
    return { ok: false, message: 'Admission intro is required.' };
  }

  if (effectiveDateValue && !effectiveDate) {
    return { ok: false, message: 'Effective date is invalid.' };
  }

  if (!validateUrl(ctaUrl)) {
    return { ok: false, message: 'CTA URL must start with /, http://, or https://.' };
  }

  if (steps.some((step) => !step.title || !step.description)) {
    return { ok: false, message: 'Each admission step needs a title and description.' };
  }

  if (requiredDocuments.some((document) => !document.title)) {
    return { ok: false, message: 'Each required document needs a title.' };
  }

  if (faqs.some((faq) => !faq.question || !faq.answer)) {
    return { ok: false, message: 'Each FAQ needs a question and answer.' };
  }

  return {
    ok: true,
    values: {
      title,
      intro,
      assessmentInfo: stringValue(formData, 'assessmentInfo'),
      eligibility: splitLines(stringValue(formData, 'eligibility')),
      campusSelectionCopy: stringValue(formData, 'campusSelectionCopy'),
      contactPhone: stringValue(formData, 'contactPhone'),
      contactEmail: stringValue(formData, 'contactEmail'),
      contactHours: stringValue(formData, 'contactHours'),
      ctaText: stringValue(formData, 'ctaText'),
      ctaUrl,
      featuredImageId: nullableId(stringValue(formData, 'featuredImageId')),
      effectiveDate,
      steps,
      requiredDocuments,
      faqs,
    },
  };
}

export function canPublishAdmissionRecord(input: {
  title: string;
  intro?: unknown;
  steps?: unknown[];
  requiredDocuments?: unknown[];
}) {
  return Boolean(input.title && (typeof input.intro === 'string' ? input.intro : textFromJson(input.intro)));
}

export function admissionStatusLabel(status: ContentStatus) {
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
