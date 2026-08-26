import { ContentStatus, MediaStatus, type Prisma } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';
import {
  campusHighlightsFromJson,
  facilitiesFromJson,
  quickFactFromJson,
  textFromJson,
  type CampusHighlight,
} from './campus-validation';

export const publicCampusInclude = {
  featuredImage: true,
  media: {
    include: {
      media: true,
    },
    orderBy: { sortOrder: 'asc' },
  },
  programs: {
    include: {
      program: true,
    },
    orderBy: { programId: 'asc' },
  },
} satisfies Prisma.CampusInclude;

function isApprovedMedia(media: { status: MediaStatus } | null | undefined) {
  return media?.status === MediaStatus.APPROVED;
}

type CampusWithPublicRelations = Prisma.CampusGetPayload<{
  include: typeof publicCampusInclude;
}>;

export type PublicCampusProgram = {
  id: string;
  name: string;
  slug: string;
  label: string | null;
  summary: string;
  gradeRange: string | null;
};

export type PublicCampus = {
  id: string;
  slug: string;
  campusNumber: number | null;
  name: string;
  label: string;
  location: string;
  address: string;
  city: string | null;
  province: string | null;
  mapUrl: string | null;
  phone: string | null;
  email: string | null;
  hours: string | null;
  description: string;
  summary: string;
  image: string;
  imageAlt: string;
  gallery: {
    id: string;
    url: string;
    altText: string;
    caption: string | null;
  }[];
  programs: PublicCampusProgram[];
  badge: string;
  capacity: string;
  grades: string;
  labs: string;
  resources: string;
  focus: string;
  highlights: CampusHighlight[];
  facilities: string[];
};

const fallbackCampusImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAkXasLvwGuTht33jlKS4Rg_h4miJ3IllI4pVj3cuKGTpWF0x87RKl7IdsDVZRmzlxKAb-yClM7DPFMl3Nm94yrZgAoHGw7qvtQE6oSa3e0Qtgv_pSygqx9Fs_bpvN8nm48-vcvGQQQxjMQS8xJrgWVp6Labi_644W6fgX222X3sx5l2i8_ufRMRNRcs48lVGx0aJ8iOKCBM8wIA0lNG_myWD6BRf2CyPC-wDLnJwjoUvuWymOzZnWCLodqmnf5K0IKYRIkZZ3APK4';

export function toPublicCampus(campus: CampusWithPublicRelations): PublicCampus {
  const quickFacts = campus.quickFacts;
  const description = textFromJson(campus.description) || campus.summary;
  const featuredImage = isApprovedMedia(campus.featuredImage) ? campus.featuredImage : null;
  const gallery = campus.media
    .flatMap((item) =>
      item.role === 'gallery' && isApprovedMedia(item.media)
        ? [
            {
              id: item.media.id,
              url: item.media.url,
              altText: item.media.altText ?? item.media.displayName ?? campus.name,
              caption: null,
            },
          ]
        : [],
    );

  return {
    id: campus.id,
    slug: campus.slug,
    campusNumber: campus.campusNumber,
    name: campus.name,
    label: campus.label ?? campus.name,
    location: campus.city ?? campus.province ?? 'Cambodia',
    address: campus.address,
    city: campus.city,
    province: campus.province,
    mapUrl: campus.mapUrl,
    phone: campus.phone,
    email: campus.email,
    hours: campus.hours,
    description,
    summary: campus.summary,
    image: featuredImage?.url ?? fallbackCampusImage,
    imageAlt: featuredImage?.altText ?? featuredImage?.displayName ?? campus.name,
    gallery,
    programs: campus.programs.map((item) => ({
      id: item.program.id,
      name: item.program.name,
      slug: item.program.slug,
      label: item.program.label,
      summary: item.program.summary,
      gradeRange: item.program.gradeRange,
    })),
    badge: quickFactFromJson(quickFacts, 'badge') || campus.label || 'Campus',
    capacity: quickFactFromJson(quickFacts, 'capacity') || 'Contact us',
    grades: quickFactFromJson(quickFacts, 'grades') || 'All levels',
    labs: quickFactFromJson(quickFacts, 'labs') || 'Learning spaces',
    resources: quickFactFromJson(quickFacts, 'resources') || 'Campus resources',
    focus: quickFactFromJson(quickFacts, 'focus') || campus.summary,
    highlights: campusHighlightsFromJson(quickFacts),
    facilities: facilitiesFromJson(campus.facilities),
  };
}

export async function getPublishedCampuses() {
  const campuses = await prisma.campus.findMany({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicCampusInclude,
    orderBy: [{ sortOrder: 'asc' }, { campusNumber: 'asc' }, { name: 'asc' }],
  });

  return campuses.map(toPublicCampus);
}

export async function getPublishedCampusBySlug(slug: string) {
  const campus = await prisma.campus.findFirst({
    where: {
      slug,
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicCampusInclude,
  });

  return campus ? toPublicCampus(campus) : null;
}

export async function getRelatedPublishedCampuses(currentCampusId: string, count = 2) {
  const campuses = await prisma.campus.findMany({
    where: {
      id: {
        not: currentCampusId,
      },
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicCampusInclude,
    orderBy: [{ sortOrder: 'asc' }, { campusNumber: 'asc' }, { name: 'asc' }],
    take: count,
  });

  return campuses.map(toPublicCampus);
}
