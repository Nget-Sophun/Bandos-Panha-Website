import { ContentStatus, MediaStatus, type Prisma } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';
import { itemsFromJson, textFromJson } from './program-validation';

export const publicProgramInclude = {
  brochureMedia: true,
  featuredImage: true,
  campuses: {
    include: {
      campus: {
        include: {
          featuredImage: true,
        },
      },
    },
    orderBy: { campusId: 'asc' },
  },
  sections: {
    where: {
      isEnabled: true,
    },
    include: {
      image: true,
    },
    orderBy: { sortOrder: 'asc' },
  },
} satisfies Prisma.ProgramInclude;

type ProgramWithPublicRelations = Prisma.ProgramGetPayload<{
  include: typeof publicProgramInclude;
}>;

export type PublicProgramLevel = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
};

export type PublicProgramCard = {
  title: string;
  description: string;
  image: string;
};

export type PublicProgramTextItem = {
  title: string;
  description: string;
};

export type PublicProgramMilestone = {
  label: string;
  title: string;
  description: string;
};

export type PublicProgramCampus = {
  id: string;
  name: string;
  slug: string;
  location: string;
  image: string | null;
};

export type PublicProgram = {
  id: string;
  name: string;
  slug: string;
  label: string | null;
  summary: string;
  overview: string;
  overviewImage: string;
  ageRange: string | null;
  gradeRange: string | null;
  coreLearningAreas: PublicProgramCard[];
  curriculumHighlights: string[];
  whyMatters: PublicProgramTextItem[];
  benefits: string[];
  standards: PublicProgramTextItem[];
  learningApproach: {
    description: string;
    highlights: PublicProgramTextItem[];
    image: string;
  };
  milestones: PublicProgramMilestone[];
  galleryImages: string[];
  ctaText: string | null;
  ctaUrl: string | null;
  brochureUrl: string | null;
  image: string | null;
  imageAlt: string;
  levels: PublicProgramLevel[];
  campuses: PublicProgramCampus[];
};

export const managedProgramSlugs = [
  'khmer-general-education',
  'english-general-education',
  'chinese-general-education',
] as const;

export type ManagedProgramSlug = (typeof managedProgramSlugs)[number];

export const programRouteLabels: Record<ManagedProgramSlug, string> = {
  'khmer-general-education': 'Khmer',
  'english-general-education': 'English',
  'chinese-general-education': 'Chinese',
};

export const fallbackProgramImages: Record<string, string> = {
  'khmer-general-education':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCuXMNB8ogMt5dCOp2yH3crd2Cmd9FK92kFi0b_Em6Kvsqy-Qj7jXG6a8Dub0VVof8iuDwYNRTm98xDAM5wZ_y_6hQTtS_caDRst9YhR1mGIsL7lgAqCJCsXArea7z6plKFkzr8jIyYWBlsG75lbZ6H6xZCy8j9tv0zNkN4n2yXuFJ3UaEMBJ7qg1qimO5KkhNV6wbGSZgmKnwbKjYM-SKIypf9YT9cnV0HnW9Fiyr-tkc5-3K7odfzK41xENsrncSXPjFGYZDgRLI',
  'english-general-education':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCNOzAdqHk16fDvQHyBFiyAQZ46ESn-DAc1EgS4gSJqpTtl495IwDA7C3URnGE2LHZOP-4AfZCFZCNeK_yTuhc624r523ElUQuVucKDsrG22COSXsdMsANgrlp4Artw3NnlAs3w2qwkWmbqfGk-IeerRMZXXIGIPeaHCs6ww7Fk8Z_m45sTTc2qMjNiqhU7EtvRJjmrETZQysZnb1XxNA4_Egqy6jeTtHimzvBLy8I2c_p6vWAwN934KTxWZTZu09ZgG2WWiLcTiCw',
  'chinese-general-education':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAsGQtkYyUkJ6cepM8hk_iQUwOBoGSE92ylcVUBierPLgiwQErvlAOW2HPI-3nVOMttQmNxo5zxEseqq-A3R_fRB8TPx2Dp6FYi2LB1v_nSV-2TwXHP4oS6fYh35FyTHLl8dQ2_Cy183tLRnppvuuy9ujGHE-nkyLb6scWW9ifo6WgvsiJIDfTpeOXn3EPxwvTELu7Gn7sXInmIQHYZ79aAjXq7VJViSwnyK1fpTyH7LJxBFWTUpr2iSek5N0oCwuucywb_EDv5aHk',
};

function sectionDescription(body: unknown) {
  if (body && typeof body === 'object' && 'description' in body) {
    const description = (body as { description?: unknown }).description;
    return typeof description === 'string' ? description : '';
  }

  return '';
}

function bodyString(body: unknown, key: string) {
  if (body && typeof body === 'object' && key in body) {
    const value = (body as Record<string, unknown>)[key];
    return typeof value === 'string' ? value : '';
  }

  return '';
}

function bodyStringList(body: unknown, key: string) {
  if (body && typeof body === 'object' && key in body) {
    const value = (body as Record<string, unknown>)[key];
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
  }

  return [];
}

function structuredItemsFromJson(value: unknown): PublicProgramTextItem[] {
  if (!value || typeof value !== 'object' || !('items' in value)) {
    return [];
  }

  const items = (value as { items?: unknown }).items;

  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => {
      if (typeof item === 'string') {
        return {
          title: item,
          description: '',
        };
      }

      if (item && typeof item === 'object') {
        const record = item as Record<string, unknown>;
        return {
          title: typeof record.title === 'string' ? record.title : '',
          description: typeof record.description === 'string' ? record.description : '',
        };
      }

      return {
        title: '',
        description: '',
      };
    })
    .filter((item) => item.title);
}

function mediaImageUrl(section: ProgramWithPublicRelations['sections'][number]) {
  return section.image?.status === MediaStatus.APPROVED ? section.image.url : bodyString(section.body, 'imageUrl');
}

function learningApproachFromJson(value: unknown) {
  if (!value || typeof value !== 'object') {
    return {
      description: '',
      image: '',
      highlights: [],
    };
  }

  const record = value as Record<string, unknown>;
  const highlights = Array.isArray(record.highlights)
    ? record.highlights
        .map((item) => {
          if (!item || typeof item !== 'object') {
            return {
              title: '',
              description: '',
            };
          }

          const highlight = item as Record<string, unknown>;
          return {
            title: typeof highlight.title === 'string' ? highlight.title : '',
            description: typeof highlight.description === 'string' ? highlight.description : '',
          };
        })
        .filter((item) => item.title && item.description)
    : [];

  return {
    description: typeof record.description === 'string' ? record.description : '',
    image: typeof record.imageUrl === 'string' ? record.imageUrl : '',
    highlights,
  };
}

const fallbackLearningAreaImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAZw_owXsibcEzwFJYpz5Fpm3MUEAGLD3JyvNtlBoGSvNiv4LxkJ2wiNf8gLP79PcAT2i3wYho96odUP4CHFssYN7EbQIOvP3WAEN_ohUAqPBMlfVjohe0I41tJRWiHtPO5P5BY1nQbmbakkEJGCK2CBpRxiKZ0ZMRy6CrvzZbFak0NPHwFGJ1grIS6piyaTu_duCkIiPF8LX79tDwVbW0NjXxo5tU0MNfgpCKg5YfdsIgP40QUtaq6SfLWKZaQR2K33YR38Fo2bKE',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBrdo-BG7pRsOtgDX7FybbKxnKIZso7Dia6Ql4CmRJRDvt3-6Esbt1lkSB7uV1RynksYBrXz0uwu74Fd9hJSJw79A01KQ_ZjbRr_hX53he0elSlSVZ-Tdu0MTKSQSH9pX_OZGHKRcuYP5T_6mU7BIMm9c0wNxw953ZCrrHNSlZD1P2PQBCubKZHgzLQAOtb0OCA6ZpRc2aHINXXsfyHO4vBlo-T6YZORfSXsY1x90Ctt_3l587gxA1vjkGXxmU8QdACMTdhFe8I-BI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB5veJ8O7xVHFFa7Qwyt_igt4xJsU_xP1HLmANtI5FCR9JVpGgy0xdbhX335dj9Y7FaXABgaoiXR6SjGByC6Z6PgcfsNMXUplGHHc74D1G5TZTn8Kv0npshBkaHdJkayIjxH8DtfK79MVs6ejukn9XJyPDUkXfi46blJXMUdBr8D6n2t-BdG3QJL5vUHPiIUrXpk8mZKlvuNhD7YU68RBDdlurswNtPVveaCWavRmuZmBK6JiPIXZO8E0t74EeGmKmAxi0_b6OiGRg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCqI2ECpcWghzP8VAj-Fvc4QAHxK_8kkG0ai20E8GTN-BPozokcrC3MrTD4fB_bxRbQXxjTRtFXjtQwc-2nvbD1dKM0FL-488NS-VRXODd3xi_m5kVgWwnL_UXxGoZyfiL_ZvxEbFAnSYA8sKn4TkJNCqdYIyH72gYrZ_q5fCJmHdc1t7XwKifo_6LJzviJANsHDWZWP-jsQBqJ4lB-T4KtjseciKLClAv0PgfR9aaxf0czZRMq4tZN72R8T6gRNG6BLCNAr3uvQ3k',
];

export function toPublicProgram(program: ProgramWithPublicRelations): PublicProgram {
  const featuredImage = program.featuredImage?.status === MediaStatus.APPROVED ? program.featuredImage : null;
  const image = featuredImage?.url ?? fallbackProgramImages[program.slug] ?? null;
  const brochureMedia = program.brochureMedia?.status === MediaStatus.APPROVED ? program.brochureMedia : null;
  const overviewImage =
    program.sections.find((section) => section.sectionType === 'overview_media')
      ? mediaImageUrl(program.sections.find((section) => section.sectionType === 'overview_media')!)
      : '';
  const learningApproach = learningApproachFromJson(program.learningApproach);
  const coreLearningAreas = program.sections
    .filter((section) => section.sectionType === 'learning_area')
    .map((section, index) => ({
      title: section.title,
      description: sectionDescription(section.body),
      image: mediaImageUrl(section) || fallbackLearningAreaImages[index % fallbackLearningAreaImages.length],
    }));
  const milestones = program.sections
    .filter((section) => section.sectionType === 'milestone')
    .map((section) => ({
      label: section.subtitle ?? (bodyString(section.body, 'label') || section.title),
      title: section.title,
      description: sectionDescription(section.body),
    }));
  const galleryImages = program.sections
    .filter((section) => section.sectionType === 'gallery_image')
    .map(mediaImageUrl)
    .filter(Boolean);
  const standards = structuredItemsFromJson(program.standards);
  const whyMatters = structuredItemsFromJson(program.benefits);
  const curriculumHighlights = itemsFromJson(program.curriculumHighlights);

  return {
    id: program.id,
    name: program.name,
    slug: program.slug,
    label: program.label,
    summary: program.summary,
    overview: textFromJson(program.overview) || program.summary,
    overviewImage: overviewImage || image || fallbackLearningAreaImages[1],
    ageRange: program.ageRange,
    gradeRange: program.gradeRange,
    coreLearningAreas,
    curriculumHighlights,
    whyMatters,
    benefits: whyMatters.map((item) => item.title),
    standards,
    learningApproach: {
      description: learningApproach.description,
      highlights: learningApproach.highlights,
      image: learningApproach.image || image || fallbackLearningAreaImages[0],
    },
    milestones,
    galleryImages,
    ctaText: program.ctaText,
    ctaUrl: program.ctaUrl,
    brochureUrl: brochureMedia?.url ?? null,
    image,
    imageAlt: featuredImage?.altText ?? featuredImage?.displayName ?? program.name,
    levels: program.sections
      .filter((section) => section.sectionType === 'level')
      .map((section, index) => ({
        id: section.id,
        title: section.title,
        subtitle: section.subtitle ?? '',
        description: sectionDescription(section.body),
        features: bodyStringList(section.body, 'features'),
        image: mediaImageUrl(section) || fallbackLearningAreaImages[index % fallbackLearningAreaImages.length],
      })),
    campuses: program.campuses
      .filter((item) => item.campus.status === ContentStatus.PUBLISHED && item.campus.publishedAt)
      .map((item) => ({
        id: item.campus.id,
        name: item.campus.name,
        slug: item.campus.slug,
        location: item.campus.city ?? item.campus.province ?? 'Cambodia',
        image: item.campus.featuredImage?.status === MediaStatus.APPROVED ? item.campus.featuredImage.url : null,
      })),
  };
}

export async function getPublishedProgramBySlug(slug: ManagedProgramSlug) {
  const program = await prisma.program.findFirst({
    where: {
      slug,
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicProgramInclude,
  });

  return program ? toPublicProgram(program) : null;
}

export async function getPublishedManagedPrograms() {
  const programs = await prisma.program.findMany({
    where: {
      slug: {
        in: [...managedProgramSlugs],
      },
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicProgramInclude,
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
  });

  return programs.map(toPublicProgram);
}
