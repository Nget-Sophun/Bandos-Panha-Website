import { ContentStatus, MediaStatus, type Prisma } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';
import { contactValue, itemsFromJson, textFromJson, tuitionExperienceFromJson } from './tuition-validation';

export const publicTuitionInclude = {
  featuredImage: true,
  downloadMedia: true,
  feeRows: {
    orderBy: [{ sortOrder: 'asc' }, { levelName: 'asc' }],
  },
  incidentalFees: {
    orderBy: [{ sortOrder: 'asc' }, { title: 'asc' }],
  },
} satisfies Prisma.TuitionVersionInclude;

type TuitionWithPublicRelations = Prisma.TuitionVersionGetPayload<{
  include: typeof publicTuitionInclude;
}>;

export type PublicTuition = {
  id: string;
  academicYear: string;
  title: string;
  intro: string;
  experience: {
    overviewLabel: string;
    overviewTitle: string;
    overviewBody: string;
    estimatorNote: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  paymentTerms: string[];
  discountNotes: string[];
  policyNotes: {
    title: string;
    description: string;
    iconKey: string | null;
    iconImage: {
      url: string;
      alt: string;
    } | null;
  }[];
  contact: {
    phone: string;
    email: string;
    hours: string;
  };
  effectiveDate: Date;
  download: {
    label: string;
    url: string;
  } | null;
  image: string | null;
  imageAlt: string;
  feeRows: {
    id: string;
    levelName: string;
    amount: string;
    currency: string;
    billingPeriod: string;
    isPopular: boolean;
    notes: string | null;
  }[];
  incidentalFees: {
    id: string;
    title: string;
    description: string | null;
    amount: string | null;
    currency: string | null;
    frequency: string | null;
    isRequired: boolean;
    iconKey: string | null;
    iconImage: {
      url: string;
      alt: string;
    } | null;
  }[];
};

export const fallbackTuitionImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAiBrVRzaiA0W7XOEYGAoJeMz_nZXoCazzr1StzjFqaFidhOeR3l7t01HRuFu7jRdfORox9oWda1I7qQaV6j_PzypV5JjZNhrvIbI8DCTiMCpqTa1jyJtYlTw7IPyCAgY3cJQAxfNV6CE3JBYwfd6e7emtFVpvGUFPyYx0tFvRm8romMz9_3689beWreARNJvyazxuTCq4xGl-SrIhChIzFUf0AifeWcZH3Xq6NbW9to9XLFhCQMj8dsmJDFXeCzBkSk_qdNIr1yEg';

function formatCurrency(amount: Prisma.Decimal, currency: string | null) {
  const currencyCode = currency || 'USD';
  const numericAmount = amount.toNumber();

  if (currencyCode === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: Number.isInteger(numericAmount) ? 0 : 2,
    }).format(numericAmount);
  }

  return `${currencyCode} ${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: Number.isInteger(numericAmount) ? 0 : 2,
  }).format(numericAmount)}`;
}

function formatMoney(row: TuitionWithPublicRelations['feeRows'][number]) {
  if (row.amount) {
    return formatCurrency(row.amount, row.currency);
  }

  if (row.amountMin && row.amountMax) {
    return `${formatCurrency(row.amountMin, row.currency)} - ${formatCurrency(row.amountMax, row.currency)}`;
  }

  return 'Contact finance';
}

function formatIncidentalAmount(fee: TuitionWithPublicRelations['incidentalFees'][number]) {
  if (!fee.amount || !fee.currency) {
    return null;
  }

  return formatCurrency(fee.amount, fee.currency);
}

function mediaIdFromIconKey(iconKey: string | null) {
  return iconKey?.startsWith('media:') ? iconKey.slice('media:'.length) : null;
}

function policyNotesFromItems(items: string[]) {
  return items
    .map((item) => {
      const [title = '', description = '', iconKey = ''] = item.split('|').map((part) => part.trim());

      return {
        title,
        description,
        iconKey: mediaIdFromIconKey(iconKey) ? null : iconKey || null,
        iconMediaId: mediaIdFromIconKey(iconKey),
      };
    })
    .filter((item) => item.title || item.description || item.iconMediaId);
}

export async function toPublicTuition(tuition: TuitionWithPublicRelations): Promise<PublicTuition> {
  const featuredImage = tuition.featuredImage?.status === MediaStatus.APPROVED ? tuition.featuredImage : null;
  const downloadMedia = tuition.downloadMedia?.status === MediaStatus.APPROVED ? tuition.downloadMedia : null;
  const experience = tuitionExperienceFromJson(tuition.estimatorRules);
  const policyNoteValues = policyNotesFromItems(itemsFromJson(tuition.policyNotes));
  const iconMediaIds = [
    ...tuition.incidentalFees.map((fee) => mediaIdFromIconKey(fee.iconKey)),
    ...policyNoteValues.map((note) => note.iconMediaId),
  ].filter((id): id is string => Boolean(id));
  const iconMedia = iconMediaIds.length
    ? await prisma.media.findMany({
        where: {
          id: { in: iconMediaIds },
          status: MediaStatus.APPROVED,
        },
        select: {
          id: true,
          url: true,
          altText: true,
          displayName: true,
          fileName: true,
        },
      })
    : [];
  const iconMediaById = new Map(iconMedia.map((media) => [media.id, media]));

  return {
    id: tuition.id,
    academicYear: tuition.academicYear,
    title: tuition.title,
    intro: textFromJson(tuition.intro),
    experience: {
      overviewLabel: experience.overviewLabel,
      overviewTitle: experience.overviewTitle,
      overviewBody: experience.overviewBody,
      estimatorNote: experience.estimatorNote,
    },
    faqs: experience.faqs,
    paymentTerms: itemsFromJson(tuition.paymentTerms),
    discountNotes: itemsFromJson(tuition.discountNotes),
    policyNotes: policyNoteValues.map((note) => {
      const media = note.iconMediaId ? iconMediaById.get(note.iconMediaId) : null;

      return {
        title: note.title,
        description: note.description,
        iconKey: note.iconKey,
        iconImage: media
          ? {
              url: media.url,
              alt: media.altText || media.displayName || media.fileName,
            }
          : null,
      };
    }),
    contact: {
      phone: contactValue(tuition.contactInfo, 'phone'),
      email: contactValue(tuition.contactInfo, 'email'),
      hours: contactValue(tuition.contactInfo, 'hours'),
    },
    effectiveDate: tuition.effectiveDate,
    download: downloadMedia
      ? {
          label: downloadMedia.displayName ?? downloadMedia.fileName,
          url: downloadMedia.url,
        }
      : null,
    image: featuredImage?.url ?? fallbackTuitionImage,
    imageAlt: featuredImage?.altText ?? featuredImage?.displayName ?? tuition.title,
    feeRows: tuition.feeRows.map((row) => ({
      id: row.id,
      levelName: row.levelName,
      amount: formatMoney(row),
      currency: row.currency,
      billingPeriod: row.billingPeriod,
      isPopular: row.isPopular,
      notes: row.notes,
    })),
    incidentalFees: tuition.incidentalFees.map((fee) => ({
      id: fee.id,
      title: fee.title,
      description: fee.description,
      amount: formatIncidentalAmount(fee),
      currency: fee.currency,
      frequency: fee.frequency,
      isRequired: fee.isRequired,
      iconKey: mediaIdFromIconKey(fee.iconKey) ? null : fee.iconKey,
      iconImage: (() => {
        const mediaId = mediaIdFromIconKey(fee.iconKey);
        const media = mediaId ? iconMediaById.get(mediaId) : null;

        return media
          ? {
              url: media.url,
              alt: media.altText || media.displayName || media.fileName,
            }
          : null;
      })(),
    })),
  };
}

export async function getActivePublishedTuition() {
  const tuition = await prisma.tuitionVersion.findFirst({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
      effectiveDate: {
        lte: new Date(),
      },
    },
    include: publicTuitionInclude,
    orderBy: [{ effectiveDate: 'desc' }, { publishedAt: 'desc' }],
  });

  return tuition ? toPublicTuition(tuition) : null;
}
