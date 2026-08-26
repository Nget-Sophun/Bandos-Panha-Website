import { ContentStatus, MediaStatus, type Prisma } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';
import { contactValue, itemsFromJson, textFromJson } from './admission-validation';

export const admissionPageSlug = 'admission';
export const admissionFaqEntityType = 'admission_page';

export const publicAdmissionInclude = {
  featuredImage: true,
  steps: {
    orderBy: [{ sortOrder: 'asc' }, { stepNumber: 'asc' }],
  },
  requiredDocuments: {
    orderBy: [{ sortOrder: 'asc' }, { title: 'asc' }],
  },
} satisfies Prisma.AdmissionPageInclude;

type AdmissionWithPublicRelations = Prisma.AdmissionPageGetPayload<{
  include: typeof publicAdmissionInclude;
}>;

export type PublicAdmission = {
  id: string;
  title: string;
  intro: string;
  assessmentInfo: string;
  eligibility: string[];
  campusSelectionCopy: string;
  contact: {
    phone: string;
    email: string;
    hours: string;
  };
  ctaText: string | null;
  ctaUrl: string | null;
  image: string | null;
  imageAlt: string;
  effectiveDate: Date | null;
  steps: {
    id: string;
    stepNumber: number;
    title: string;
    description: string;
    iconKey: string | null;
    iconImage: {
      url: string;
      alt: string;
    } | null;
  }[];
  requiredDocuments: {
    id: string;
    title: string;
    description: string | null;
    isRequired: boolean;
  }[];
  faqs: {
    id: string;
    question: string;
    answer: string;
  }[];
};

export const fallbackAdmissionImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCeWMxZ_O5AaAA0M3fh9cKcwVsqY3ieBdoxj-BusYGVHzO9I8F4WLmLd8zAIBLiElSEdd3TjtbIFziE0V19Jy-1TY_oel7nohHNEXA5pK6FlFk6evSe1hblsKWUwhZfvArjAjlId2tGMIh5FI36PEtBxFt8howj1S8xu7Rx_KWg6506v3FA67uUwbIFYPMOyhWObBNIo5KZnQk2ozxl3rkQ6bY-BT4T8aaa8dIpU1U6Cislp8FajteyFC0iufRyN2Fq_zAX8-POR8Y';

function mediaIdFromIconKey(iconKey: string | null) {
  return iconKey?.startsWith('media:') ? iconKey.slice('media:'.length) : null;
}

export async function toPublicAdmission(page: AdmissionWithPublicRelations): Promise<PublicAdmission> {
  const featuredImage = page.featuredImage?.status === MediaStatus.APPROVED ? page.featuredImage : null;
  const iconMediaIds = page.steps.map((step) => mediaIdFromIconKey(step.iconKey)).filter((id): id is string => Boolean(id));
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
  const faqs = await prisma.faq.findMany({
    where: {
      entityType: admissionFaqEntityType,
      entityId: page.id,
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    orderBy: [{ sortOrder: 'asc' }, { question: 'asc' }],
  });

  return {
    id: page.id,
    title: page.title,
    intro: textFromJson(page.intro),
    assessmentInfo: textFromJson(page.assessmentInfo),
    eligibility: itemsFromJson(page.eligibility),
    campusSelectionCopy: textFromJson(page.campusSelectionCopy),
    contact: {
      phone: contactValue(page.contactInfo, 'phone'),
      email: contactValue(page.contactInfo, 'email'),
      hours: contactValue(page.contactInfo, 'hours'),
    },
    ctaText: page.ctaText,
    ctaUrl: page.ctaUrl,
    image: featuredImage?.url ?? fallbackAdmissionImage,
    imageAlt: featuredImage?.altText ?? featuredImage?.displayName ?? page.title,
    effectiveDate: page.effectiveDate,
    steps: page.steps.map((step) => ({
      id: step.id,
      stepNumber: step.stepNumber,
      title: step.title,
      description: step.description,
      iconKey: mediaIdFromIconKey(step.iconKey) ? null : step.iconKey,
      iconImage: (() => {
        const mediaId = mediaIdFromIconKey(step.iconKey);
        const media = mediaId ? iconMediaById.get(mediaId) : null;

        return media
          ? {
              url: media.url,
              alt: media.altText || media.displayName || media.fileName,
            }
          : null;
      })(),
    })),
    requiredDocuments: page.requiredDocuments.map((document) => ({
      id: document.id,
      title: document.title,
      description: document.description,
      isRequired: document.isRequired,
    })),
    faqs: faqs.map((faq) => ({
      id: faq.id,
      question: faq.question,
      answer: faq.answer,
    })),
  };
}

export async function getPublishedAdmissionPage() {
  const page = await prisma.admissionPage.findFirst({
    where: {
      slug: admissionPageSlug,
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicAdmissionInclude,
  });

  return page ? toPublicAdmission(page) : null;
}
