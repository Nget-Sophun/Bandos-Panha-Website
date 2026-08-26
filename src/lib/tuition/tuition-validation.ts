import { ContentStatus, Prisma } from '../../../generated/prisma/client';

export type TuitionFeeRowValue = {
  levelName: string;
  amount: Prisma.Decimal | null;
  amountMin: Prisma.Decimal | null;
  amountMax: Prisma.Decimal | null;
  currency: string;
  billingPeriod: string;
  isPopular: boolean;
  notes: string;
};

export type TuitionIncidentalFeeValue = {
  title: string;
  description: string;
  amount: Prisma.Decimal | null;
  currency: string;
  frequency: string;
  isRequired: boolean;
  iconKey: string;
};

export type TuitionFaqValue = {
  question: string;
  answer: string;
};

export type TuitionExperienceValue = {
  overviewLabel: string;
  overviewTitle: string;
  overviewBody: string;
  estimatorNote: string;
  faqs: TuitionFaqValue[];
};

export type TuitionFormValues = {
  academicYear: string;
  title: string;
  intro: string;
  experience: TuitionExperienceValue;
  paymentTerms: string[];
  discountNotes: string[];
  policyNotes: string[];
  contactPhone: string;
  contactEmail: string;
  contactHours: string;
  effectiveDate: Date;
  featuredImageId: string | null;
  downloadMediaId: string | null;
  feeRows: TuitionFeeRowValue[];
  incidentalFees: TuitionIncidentalFeeValue[];
};

export type TuitionValidationResult =
  | { ok: true; values: TuitionFormValues }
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

export function tuitionExperienceFromJson(value: unknown): TuitionExperienceValue {
  const fallback: TuitionExperienceValue = {
    overviewLabel: 'Commitment to Excellence',
    overviewTitle: 'Investing in a Global Future',
    overviewBody:
      "At Bandos Panha International Academy, we believe that education is the most significant investment a family can make. Our tuition structure is designed to reflect the high caliber of our programs, resources, and student support.\n\nWe are committed to maintaining a transparent pricing model so families can plan their children's educational path with confidence and ease.",
    estimatorNote: 'Estimated annual tuition excludes uniforms and transport.',
    faqs: [
      {
        question: 'Are there scholarships available for high-achieving students?',
        answer: 'Scholarship availability is reviewed by the school each academic year. Please contact finance for current criteria and deadlines.',
      },
      {
        question: 'Does the tuition include school lunch and transportation?',
        answer: 'School lunch and transportation are optional services and are billed separately from core tuition fees.',
      },
      {
        question: 'Can I pay tuition monthly?',
        answer: 'Standard payment plans are annual, semi-annual, and quarterly. Monthly payment options may be available through specific finance arrangements.',
      },
    ],
  };

  if (!value || typeof value !== 'object') {
    return fallback;
  }

  const record = value as Record<string, unknown>;
  const overview = record.overview && typeof record.overview === 'object' ? record.overview as Record<string, unknown> : {};
  const estimator = record.estimator && typeof record.estimator === 'object' ? record.estimator as Record<string, unknown> : {};
  const faqs = Array.isArray(record.faqs)
    ? record.faqs
        .map((item) => {
          if (!item || typeof item !== 'object') {
            return null;
          }

          const faq = item as Record<string, unknown>;
          const question = typeof faq.question === 'string' ? faq.question.trim() : '';
          const answer = typeof faq.answer === 'string' ? faq.answer.trim() : '';

          return question && answer ? { question, answer } : null;
        })
        .filter((item): item is TuitionFaqValue => Boolean(item))
    : [];

  return {
    overviewLabel: typeof overview.label === 'string' && overview.label.trim() ? overview.label.trim() : fallback.overviewLabel,
    overviewTitle: typeof overview.title === 'string' && overview.title.trim() ? overview.title.trim() : fallback.overviewTitle,
    overviewBody: typeof overview.body === 'string' && overview.body.trim() ? overview.body.trim() : fallback.overviewBody,
    estimatorNote: typeof estimator.note === 'string' && estimator.note.trim() ? estimator.note.trim() : fallback.estimatorNote,
    faqs: faqs.length ? faqs : fallback.faqs,
  };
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

function splitLines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseDate(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function parseBoolean(value: string) {
  return ['1', 'true', 'yes', 'popular', 'required'].includes(value.trim().toLowerCase());
}

function parseDecimal(value: string) {
  const normalized = value.trim().replace(/[$,]/g, '');

  if (!normalized) {
    return null;
  }

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return null;
  }

  return new Prisma.Decimal(normalized);
}

function parseAmount(value: string) {
  const normalized = value.trim();

  if (normalized.includes('-')) {
    const [min = '', max = ''] = normalized.split('-').map((part) => part.trim());

    return {
      amount: null,
      amountMin: parseDecimal(min),
      amountMax: parseDecimal(max),
    };
  }

  return {
    amount: parseDecimal(normalized),
    amountMin: null,
    amountMax: null,
  };
}

function mediaIconKey(mediaId: string, fallbackIconKey: string) {
  return mediaId ? `media:${mediaId}` : fallbackIconKey;
}

function parseFeeRows(value: string): TuitionFeeRowValue[] {
  return splitLines(value).map((line) => {
    const [levelName = '', amountValue = '', currency = 'USD', billingPeriod = 'year', popular = '', notes = ''] = line
      .split('|')
      .map((part) => part.trim());
    const amount = parseAmount(amountValue);

    return {
      levelName,
      ...amount,
      currency: currency || 'USD',
      billingPeriod: billingPeriod || 'year',
      isPopular: parseBoolean(popular),
      notes,
    };
  });
}

function parseFeeRowFields(formData: FormData): TuitionFeeRowValue[] {
  const levelNames = stringArrayPreserveEmpty(formData, 'feeRowLevelName');
  const amountValues = stringArrayPreserveEmpty(formData, 'feeRowAmount');
  const currencies = stringArrayPreserveEmpty(formData, 'feeRowCurrency');
  const billingPeriods = stringArrayPreserveEmpty(formData, 'feeRowBillingPeriod');
  const popularValues = stringArrayPreserveEmpty(formData, 'feeRowPopular');
  const notes = stringArrayPreserveEmpty(formData, 'feeRowNotes');
  const count = Math.max(levelNames.length, amountValues.length, currencies.length, billingPeriods.length, popularValues.length, notes.length);

  return Array.from({ length: count }, (_, index) => ({
    levelName: levelNames[index] ?? '',
    ...parseAmount(amountValues[index] ?? ''),
    currency: currencies[index] || 'USD',
    billingPeriod: billingPeriods[index] || 'year',
    isPopular: parseBoolean(popularValues[index] ?? ''),
    notes: notes[index] ?? '',
  }));
}

function parseIncidentalFees(value: string): TuitionIncidentalFeeValue[] {
  return splitLines(value).map((line) => {
    const [title = '', description = '', amountValue = '', currency = 'USD', frequency = '', required = '', iconKey = ''] = line
      .split('|')
      .map((part) => part.trim());

    return {
      title,
      description,
      amount: parseDecimal(amountValue),
      currency: currency || 'USD',
      frequency,
      isRequired: parseBoolean(required),
      iconKey,
    };
  });
}

function parseIncidentalFeeFields(formData: FormData): TuitionIncidentalFeeValue[] {
  const titles = stringArrayPreserveEmpty(formData, 'incidentalTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'incidentalDescription');
  const amountValues = stringArrayPreserveEmpty(formData, 'incidentalAmount');
  const currencies = stringArrayPreserveEmpty(formData, 'incidentalCurrency');
  const frequencies = stringArrayPreserveEmpty(formData, 'incidentalFrequency');
  const requiredValues = stringArrayPreserveEmpty(formData, 'incidentalRequirement');
  const iconKeys = stringArrayPreserveEmpty(formData, 'incidentalIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'incidentalIconMediaId');
  const count = Math.max(titles.length, descriptions.length, amountValues.length, currencies.length, frequencies.length, requiredValues.length, iconKeys.length, iconMediaIds.length);

  return Array.from({ length: count }, (_, index) => ({
    title: titles[index] ?? '',
    description: descriptions[index] ?? '',
    amount: parseDecimal(amountValues[index] ?? ''),
    currency: currencies[index] || 'USD',
    frequency: frequencies[index] ?? '',
    isRequired: parseBoolean(requiredValues[index] ?? ''),
    iconKey: mediaIconKey(iconMediaIds[index] ?? '', iconKeys[index] ?? ''),
  }));
}

function parseFaqs(value: string): TuitionFaqValue[] {
  return splitLines(value).map((line) => {
    const [question = '', answer = ''] = line.split('|').map((part) => part.trim());

    return { question, answer };
  });
}

function parseFaqFields(formData: FormData): TuitionFaqValue[] {
  const questions = stringArrayPreserveEmpty(formData, 'faqQuestion');
  const answers = stringArrayPreserveEmpty(formData, 'faqAnswer');
  const count = Math.max(questions.length, answers.length);

  return Array.from({ length: count }, (_, index) => ({
    question: questions[index] ?? '',
    answer: answers[index] ?? '',
  }));
}

function parsePaymentTermFields(formData: FormData) {
  const titles = stringArrayPreserveEmpty(formData, 'paymentTermTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'paymentTermDescription');
  const highlights = stringArrayPreserveEmpty(formData, 'paymentTermHighlight');
  const notes = stringArrayPreserveEmpty(formData, 'paymentTermNote');
  const count = Math.max(titles.length, descriptions.length, highlights.length, notes.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';
    const highlight = highlights[index] ?? '';
    const note = notes[index] ?? '';

    return [title, description, highlight, note].filter(Boolean).length
      ? `${title} | ${description} | ${highlight} | ${note}`
      : '';
  }).filter(Boolean);
}

function parseTitleDescriptionFields(formData: FormData, titleKey: string, descriptionKey: string) {
  const titles = stringArrayPreserveEmpty(formData, titleKey);
  const descriptions = stringArrayPreserveEmpty(formData, descriptionKey);
  const count = Math.max(titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title || description ? `${title} | ${description}` : '';
  }).filter(Boolean);
}

function parsePolicyNoteFields(formData: FormData) {
  const titles = stringArrayPreserveEmpty(formData, 'policyNoteTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'policyNoteDescription');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'policyNoteIconMediaId');
  const count = Math.max(titles.length, descriptions.length, iconMediaIds.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';
    const iconKey = mediaIconKey(iconMediaIds[index] ?? '', '');

    return [title, description, iconKey].filter(Boolean).length
      ? `${title} | ${description} | ${iconKey}`
      : '';
  }).filter(Boolean);
}

function parseTitleDescriptionTextarea(value: string) {
  return splitLines(value).map((line) => {
    const [title = '', description = '', iconKey = ''] = line.split('|').map((part) => part.trim());

    return [title, description, iconKey].filter(Boolean).join(' | ');
  });
}

export function parseTuitionFormData(formData: FormData): TuitionValidationResult {
  const academicYear = stringValue(formData, 'academicYear');
  const title = stringValue(formData, 'title');
  const intro = stringValue(formData, 'intro');
  const effectiveDateValue = stringValue(formData, 'effectiveDate');
  const effectiveDate = parseDate(effectiveDateValue);
  const feeRows = stringValue(formData, 'feeRowsMode') === 'fields'
    ? parseFeeRowFields(formData)
    : parseFeeRows(stringValue(formData, 'feeRows'));
  const incidentalFees = stringValue(formData, 'incidentalFeesMode') === 'fields'
    ? parseIncidentalFeeFields(formData)
    : parseIncidentalFees(stringValue(formData, 'incidentalFees'));
  const faqs = stringValue(formData, 'faqsMode') === 'fields'
    ? parseFaqFields(formData)
    : parseFaqs(stringValue(formData, 'faqs'));

  if (!academicYear) {
    return { ok: false, message: 'Academic year is required.' };
  }

  if (!title) {
    return { ok: false, message: 'Tuition title is required.' };
  }

  if (!intro) {
    return { ok: false, message: 'Tuition intro is required.' };
  }

  if (!effectiveDate) {
    return { ok: false, message: 'Effective date is required.' };
  }

  if (feeRows.some((row) => !row.levelName || !row.currency || !row.billingPeriod)) {
    return { ok: false, message: 'Each fee row needs a label, currency, and billing period.' };
  }

  if (incidentalFees.some((fee) => !fee.title)) {
    return { ok: false, message: 'Each incidental fee needs a title.' };
  }

  if (faqs.some((faq) => !faq.question || !faq.answer)) {
    return { ok: false, message: 'Each FAQ needs a question and answer separated by a pipe.' };
  }

  return {
    ok: true,
    values: {
      academicYear,
      title,
      intro,
      experience: {
        overviewLabel: stringValue(formData, 'overviewLabel'),
        overviewTitle: stringValue(formData, 'overviewTitle'),
        overviewBody: stringValue(formData, 'overviewBody'),
        estimatorNote: stringValue(formData, 'estimatorNote'),
        faqs,
      },
      paymentTerms: stringValue(formData, 'paymentTermsMode') === 'fields'
        ? parsePaymentTermFields(formData)
        : splitLines(stringValue(formData, 'paymentTerms')),
      discountNotes: stringValue(formData, 'discountNotesMode') === 'fields'
        ? parseTitleDescriptionFields(formData, 'discountNoteTitle', 'discountNoteDescription')
        : splitLines(stringValue(formData, 'discountNotes')),
      policyNotes: stringValue(formData, 'policyNotesMode') === 'fields'
        ? parsePolicyNoteFields(formData)
        : parseTitleDescriptionTextarea(stringValue(formData, 'policyNotes')),
      contactPhone: stringValue(formData, 'contactPhone'),
      contactEmail: stringValue(formData, 'contactEmail'),
      contactHours: stringValue(formData, 'contactHours'),
      effectiveDate,
      featuredImageId: nullableId(stringValue(formData, 'featuredImageId')),
      downloadMediaId: nullableId(stringValue(formData, 'downloadMediaId')),
      feeRows,
      incidentalFees,
    },
  };
}

export function canPublishTuitionRecord(input: { academicYear: string; title: string; intro?: unknown; effectiveDate: Date }) {
  return Boolean(input.academicYear && input.title && input.effectiveDate && (typeof input.intro === 'string' ? input.intro : textFromJson(input.intro)));
}

export function tuitionStatusLabel(status: ContentStatus) {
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
