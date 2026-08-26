import { MediaStatus, SettingValueType } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';

export const homePageSettingKey = 'home.page';

export type HomeTrustIconKey =
  | 'book'
  | 'building'
  | 'graduation'
  | 'globe'
  | 'heart'
  | 'languages'
  | 'map'
  | 'shield'
  | 'users';

export type HomeImage = {
  mediaId: string | null;
  url: string;
  alt: string;
};

const emptyIconImage: HomeImage = { mediaId: null, url: '', alt: '' };

export type HomePageContent = {
  hero: {
    poster: HomeImage;
    videoUrl: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: HomeImage;
    quote: string;
    quoteAuthor: string;
  };
  stats: Array<{
    value: string;
    label: string;
  }>;
  programs: {
    title: string;
    description: string;
  };
  trust: {
    title: string;
    description: string;
    factors: Array<{
      iconKey: HomeTrustIconKey;
      iconImage: HomeImage;
      title: string;
      description: string;
    }>;
  };
  partners: {
    title: string;
    logos: Array<{
      image: HomeImage;
      linkUrl: string;
    }>;
  };
  campuses: {
    title: string;
    ctaLabel: string;
  };
  news: {
    title: string;
    ctaLabel: string;
  };
  gallery: {
    title: string;
    images: HomeImage[];
  };
};

const imageUrls = {
  heroPoster:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB3s-t60kqVryuTdi_STtgYXxqdJmaarHmjq5wGE94QHnyCnjCFMn7_u9Jb8Fe3zRzzMmmTr3fGTSJFculwSh1HgpMeMfwZ1hDnG8TqoaygwVltPwUbuLl1c50Wv7-2hEdNEY9NnudqlL0xcuXjPdC22KcWAQtKbDn-qebDQNRvErOETm9G0IVLM3UD1sw6C2vpNLsfAAwFholJ7RdnjSdUQxFbd4WlpGCn6adiPpuGEJYN-XFaUSj3nOuouihW5hyK6SBl1AKHElc',
  intro:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAaH5ktkEAPPVxn3qocY2tufiQ8YJKfg7EIqxO9-lxD-8Ap3pXmDWjOz_7yXaUrauCbpIYuxtYE9FREAYR3e2ACo-3RJLngMQq0gXM5ReSEB-4VrKCQhF8sA2-dBeWRIa2BQaFXGgBDPvvH9N8TtO2uKhIkdv5pR395SDm_eTlIf37X9OGLp56i2It2o7QBaxS34O2UXeVPQI24yXfvMjdY_tU2eQcJei-dU82QNsTcb_LmIYUVHK7kg0sHsN6nqa7Hy17O23_tsvM',
  gallery: [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC1rVS1uM7InbnRsnZDFyxRWUrLSK_g2hczAjVDA5mhdwOvlWoLrh47hsAfHlKNqez_27o_XWpL2ZAZpoqt_xB0nfWXQ9xxnBIUFJl7kKzqmN4lTqGUTOhxBfU-qw2itSBSVQ8mAN1oh_oYHMGRl_bjvTv8skPprX0VZrCbs4M_Rr7XgwAKDnNDplKGSm_yHoCBprdSumqyOv9AVDR2qbPKwxDQaURAQe9ugKd7zF046aecSBYZ7seWT_INjZqnb34nRg3F-9YKLq8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBa9Om2pHLlF-5-5MxmUxALOZLhoBuK29XIP79W1xFeMFtmSZjuwZZqiLtL3oEHi7cy_8yN5sco2L8O9k8boYlLwNxqc2zlwYIrDNv1UvlsElMoLIHteJ-wmM1cHKC7s2xrAQV33gvJ9L7ZQAX_FnkZbNTxz2j2dL-GsWbBn_L1YUSHzmGy8WKjWkk27xW9x57PWoM_SVI0_Mcwxra9FDOzNLzZ3O3BHE8bjo1GsQ6IA6dJiRYlTcl6C2HS6IktABgWpD7YoZnKIpQ',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBOQidebWfGZqz4RJYdQtHGJrVngjB7-FC6uC4ehJwYd0yVNaFObvHs5tpOHmFkde3YxuwRnhaYdjmq6C0CfrnzV3l1NoJt83UR6w5TO_dTxJrmFl8gYE89uGjxBQEojuEiRWyNjesme5enCuHs6s2UBDyIN_RCVKBUve9ZycGXKO20_kkCXGKEoGt4BufU3gnMbjB_wIc9y31oUUExEfdbr1NdRx7TwKhtW-BDaQcNBYL088wr2bmVi8Hj99ZARmggbRo1uO57nMI',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAYlibVocb4NmX2zQZygCFdKLys62KKRYGc4vHX0opDPqm5rLy744MNAzNtP6GOsIU2bZ02KsAJonXB5JgmWEHB9VFCKRazrpsQrxmwhNsobv8YqdNUvTWZkhV1KuOO0pqx2f4QOv3FQnTcwzZCsgWaJ0ZPk0rOObafqPlu1dSJFvf-Ypty5ZlI2WLti01pTum6-3hfxKJuGkV0FkfdM315u0-Gj0riIX2Cm5ZN5J8m6WNDQywkFm3tkldJ68xrohLcCpJl_UYXO74',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBUQdxGBJ8uYq5h0fceW1lijG4Wuwo13s_mqiBOe0yflb8mEDEDuknKhJjNeUYEb2odnXw53Vl9koMRjnBtomZCjB9pPXwBUYs0R6kO5xOhfZTrSn6UwYIbfMH_zx8gSkT5TmXw0Qe_ctYSiEGUAe8NccHKEVqg0xpXsOM8Twav06T8UhEPj4BopyJRGThB7liYC5xaLlf2VLY0tdsID_M7Za7W19Pv8-sLQm_4QP3NoMZoMEdpS9_watYj2DbVqMLawbU0AUfpjWU',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCZLoSnD0UGKnTun4Deyb0UcFPaufahXd04FYiIMIjJ0xEVRJTG2MwoL9v1f3PuVUc3sar_IYU85cC4a_fE3Jwfrtwlm8rVoT4oyUCv04xVGoRpP_lDBOfYhnaOfUtsSBi9_f6g8EH-XzovypzrRKQVlpWctaxU0zN9LlnFaVHEHJgkPj6-vihzgdNBIYn8XPWhiS0gGnJ2EjujmMRoUxX8-b2A7KJOdvk2lsQRLB6g-FaFjkyG15ELSgiLVRo5zfoYqCI4RCnShyU',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA4JlGdgh5QrHOKmn2E1F_jCrteCW2yEvRIQyHDhcligOgW3WayISLuszPTCPQe7Y5BdtfsOT7oV9w3nuEbUCc_hNUWefU2WmHsYDR-5IE34JdASUo39iBNgTRXpkFE0VKF5Qn1S3bt7ZvvEgQE943R3BQLmT-H_PI9aeM5PFm8RPRN_2uOeKEguUBIzo2xhXtkgoqg9xrA5he2gc1lkAcXZ-cLCDXC7p96eF-l6PkTdR64qcazYExJ6ZZ0mOr_LHwDpyU1GTGKOJg',
  ],
};

export const defaultHomePageContent: HomePageContent = {
  hero: {
    poster: { mediaId: null, url: imageUrls.heroPoster, alt: 'Bandos Panha School campus life' },
    videoUrl: 'https://player.vimeo.com/video/178111198?background=1&autoplay=1&loop=1&muted=1&autopause=0&badge=0&title=0&byline=0&portrait=0&dnt=1',
  },
  intro: {
    eyebrow: 'Excellence in Education',
    title: 'Defining the Standard of Modern Cambodian Education',
    paragraphs: [
      'Since our founding, Bandos Panha has been committed to creating an environment where academic rigor meets character building. Our holistic approach ensures that students are not only bilingual but multi-culturally adept, ready to navigate the complexities of a globalized world.',
      'We provide an accredited multilingual curriculum encompassing Khmer, English, and Chinese. Our state-of-the-art facilities across 9 strategically located campuses serve as a beacon of academic excellence. We believe that by nurturing both intellect and integrity, we empower the next generation of Cambodian leaders to make a meaningful impact on the global stage.',
    ],
    image: { mediaId: null, url: imageUrls.intro, alt: 'Students' },
    quote: 'Education is the foundation of our future.',
    quoteAuthor: 'Dr. Som Nang, Founder',
  },
  stats: [
    { value: '5', label: 'Campuses' },
    { value: '3', label: 'Core Programs' },
    { value: '150+', label: 'Qualified Teachers' },
    { value: '20yr', label: 'Trusted Excellence' },
  ],
  programs: {
    title: 'Academic Programs',
    description: 'Providing a comprehensive pathway from preschool through high school, specializing in linguistic mastery and cultural depth.',
  },
  trust: {
    title: 'Why Families Trust Us',
    description: 'We combine traditional values with modern pedagogy to provide a safe and nurturing environment for every student.',
    factors: [
      { iconKey: 'book', iconImage: emptyIconImage, title: 'Strong academic foundation', description: 'Rigorous curricula that prepare students for higher education and professional success through disciplined study.' },
      { iconKey: 'languages', iconImage: emptyIconImage, title: 'Multilingual learning', description: 'Fluency in Khmer, English, and Chinese to excel in an interconnected global market and diverse cultural settings.' },
      { iconKey: 'users', iconImage: emptyIconImage, title: 'Qualified teachers', description: 'Dedicated educators with international training and a passion for teaching future generations.' },
      { iconKey: 'shield', iconImage: emptyIconImage, title: 'Safe environment', description: '24/7 security and a supportive community focused on child safety and mental well-being.' },
      { iconKey: 'map', iconImage: emptyIconImage, title: 'Multiple campuses', description: 'Conveniently located campuses across the city to serve our diverse and growing student body.' },
      { iconKey: 'heart', iconImage: emptyIconImage, title: 'Character development', description: "Instilling integrity, discipline, and respect as core pillars of every student's daily journey." },
    ],
  },
  partners: {
    title: 'Our Partners',
    logos: [],
  },
  campuses: {
    title: 'Featured Campuses',
    ctaLabel: 'View All Campuses',
  },
  news: {
    title: 'News & Updates',
    ctaLabel: 'See All News',
  },
  gallery: {
    title: 'Life at Bandos Panha',
    images: imageUrls.gallery.map((url, index) => ({ mediaId: null, url, alt: `Gallery ${index + 1}` })),
  },
};

export type HomePageValidationResult = { ok: true; content: HomePageContent } | { ok: false; message: string };

const trustIconKeys: HomeTrustIconKey[] = ['book', 'building', 'graduation', 'globe', 'heart', 'languages', 'map', 'shield', 'users'];

function stringValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function stringArrayPreserveEmpty(formData: FormData, key: string) {
  return formData.getAll(key).map((value) => (typeof value === 'string' ? value.trim() : ''));
}

function stringOr(value: unknown, fallback: string) {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function nullableString(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function normalizeUrl(value: unknown) {
  if (typeof value !== 'string') {
    return '';
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return '';
  }

  if (/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

function safeTrustIconKey(value: unknown, fallback: HomeTrustIconKey): HomeTrustIconKey {
  return typeof value === 'string' && trustIconKeys.includes(value as HomeTrustIconKey) ? (value as HomeTrustIconKey) : fallback;
}

function imageFromRecord(value: unknown, fallback: HomeImage): HomeImage {
  if (!value || typeof value !== 'object') {
    return fallback;
  }

  const record = value as Record<string, unknown>;

  return {
    mediaId: nullableString(record.mediaId),
    url: stringOr(record.url, fallback.url),
    alt: stringOr(record.alt, fallback.alt),
  };
}

function imageFromFormData(formData: FormData, prefix: string, fallback: HomeImage): HomeImage {
  return {
    mediaId: nullableString(stringValue(formData, `${prefix}MediaId`)),
    url: fallback.url,
    alt: fallback.alt,
  };
}

function iconImageFromMediaId(mediaId: unknown): HomeImage {
  return {
    ...emptyIconImage,
    mediaId: nullableString(mediaId),
  };
}

function lines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitLine(line: string) {
  return line.split('|').map((part) => part.trim());
}

function parseStatsText(value: string) {
  return lines(value)
    .map((line) => {
      const [statValue, label] = splitLine(line);
      return statValue && label ? { value: statValue, label } : null;
    })
    .filter((item): item is HomePageContent['stats'][number] => Boolean(item));
}

function normalizeStatLabel(value: unknown) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function withEditableHomeStats(stats: HomePageContent['stats']) {
  const labels = new Set(stats.map((stat) => normalizeStatLabel(stat.label)));
  const editableDefaults = defaultHomePageContent.stats.slice(0, 2);
  const needsCampusStat = !labels.has('campus') && !labels.has('campuses');
  const needsProgramStat = !labels.has('core program') && !labels.has('core programs');

  if (!needsCampusStat && !needsProgramStat) {
    return stats;
  }

  return [
    ...(needsCampusStat ? [editableDefaults[0]] : []),
    ...(needsProgramStat ? [editableDefaults[1]] : []),
    ...stats,
  ];
}

function parseTrustFactorsText(value: string) {
  return lines(value)
    .map((line) => {
      const [iconKey, title, description] = splitLine(line);
      return title && description ? { iconKey: safeTrustIconKey(iconKey, 'book'), iconImage: emptyIconImage, title, description } : null;
    })
    .filter((item): item is HomePageContent['trust']['factors'][number] => Boolean(item));
}

function parseTrustFactorsFields(formData: FormData) {
  const iconKeys = stringArrayPreserveEmpty(formData, 'trustFactorIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'trustFactorIconMediaId');
  const titles = stringArrayPreserveEmpty(formData, 'trustFactorTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'trustFactorDescription');
  const count = Math.max(iconKeys.length, iconMediaIds.length, titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title && description
      ? {
          iconKey: safeTrustIconKey(iconKeys[index], 'book'),
          iconImage: iconImageFromMediaId(iconMediaIds[index]),
          title,
          description,
        }
      : null;
  }).filter((item): item is HomePageContent['trust']['factors'][number] => Boolean(item));
}

function parseGalleryImages(formData: FormData, fallback: HomeImage[]) {
  return fallback.slice(0, 7).map((image, index) => imageFromFormData(formData, `galleryImage${index}`, image));
}

function parsePartnerLogosFields(formData: FormData) {
  const logoMediaIds = stringArrayPreserveEmpty(formData, 'partnerLogoMediaId');
  const linkUrls = stringArrayPreserveEmpty(formData, 'partnerLogoLinkUrl');
  const count = Math.max(logoMediaIds.length, linkUrls.length);

  return Array.from({ length: count }, (_, index) => {
    const image = {
      ...emptyIconImage,
      mediaId: nullableString(logoMediaIds[index]),
    };

    return image.mediaId
      ? {
          image,
          linkUrl: normalizeUrl(linkUrls[index]),
        }
      : null;
  }).filter((item): item is HomePageContent['partners']['logos'][number] => Boolean(item));
}

function parseContentRecord(value: unknown): HomePageContent {
  if (!value || typeof value !== 'object') {
    return defaultHomePageContent;
  }

  const record = value as Record<string, unknown>;
  const hero = (record.hero ?? {}) as Record<string, unknown>;
  const intro = (record.intro ?? {}) as Record<string, unknown>;
  const programs = (record.programs ?? {}) as Record<string, unknown>;
  const trust = (record.trust ?? {}) as Record<string, unknown>;
  const partners = (record.partners ?? {}) as Record<string, unknown>;
  const campuses = (record.campuses ?? {}) as Record<string, unknown>;
  const news = (record.news ?? {}) as Record<string, unknown>;
  const gallery = (record.gallery ?? {}) as Record<string, unknown>;

  return {
    hero: {
      poster: imageFromRecord(hero.poster, defaultHomePageContent.hero.poster),
      videoUrl: stringOr(hero.videoUrl, defaultHomePageContent.hero.videoUrl),
    },
    intro: {
      eyebrow: stringOr(intro.eyebrow, defaultHomePageContent.intro.eyebrow),
      title: stringOr(intro.title, defaultHomePageContent.intro.title),
      paragraphs: Array.isArray(intro.paragraphs) && intro.paragraphs.length
        ? intro.paragraphs.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        : defaultHomePageContent.intro.paragraphs,
      image: imageFromRecord(intro.image, defaultHomePageContent.intro.image),
      quote: stringOr(intro.quote, defaultHomePageContent.intro.quote),
      quoteAuthor: stringOr(intro.quoteAuthor, defaultHomePageContent.intro.quoteAuthor),
    },
    stats: Array.isArray(record.stats) && record.stats.length
      ? withEditableHomeStats(record.stats.map((item, index) => {
          const stat = item as Record<string, unknown>;
          const fallback = defaultHomePageContent.stats[index] ?? defaultHomePageContent.stats[0];
          return {
            value: stringOr(stat.value, fallback.value),
            label: stringOr(stat.label, fallback.label),
          };
        }))
      : defaultHomePageContent.stats,
    programs: {
      title: stringOr(programs.title, defaultHomePageContent.programs.title),
      description: stringOr(programs.description, defaultHomePageContent.programs.description),
    },
    trust: {
      title: stringOr(trust.title, defaultHomePageContent.trust.title),
      description: stringOr(trust.description, defaultHomePageContent.trust.description),
      factors: Array.isArray(trust.factors)
        ? trust.factors.map((item, index) => {
            const factor = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
            const fallback = defaultHomePageContent.trust.factors[index] ?? defaultHomePageContent.trust.factors[0];
            return {
              iconKey: safeTrustIconKey(factor.iconKey, fallback.iconKey),
              iconImage: imageFromRecord(factor.iconImage, fallback.iconImage),
              title: stringOr(factor.title, fallback.title),
              description: stringOr(factor.description, fallback.description),
            };
          })
        : defaultHomePageContent.trust.factors,
    },
    partners: {
      title: stringOr(partners.title, defaultHomePageContent.partners.title),
      logos: Array.isArray(partners.logos)
        ? partners.logos.map((item) => {
            const logo = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
            return {
              image: imageFromRecord(logo.image, emptyIconImage),
              linkUrl: normalizeUrl(logo.linkUrl),
            };
          }).filter((logo) => Boolean(logo.image.mediaId || logo.image.url))
        : defaultHomePageContent.partners.logos,
    },
    campuses: {
      title: stringOr(campuses.title, defaultHomePageContent.campuses.title),
      ctaLabel: stringOr(campuses.ctaLabel, defaultHomePageContent.campuses.ctaLabel),
    },
    news: {
      title: stringOr(news.title, defaultHomePageContent.news.title),
      ctaLabel: stringOr(news.ctaLabel, defaultHomePageContent.news.ctaLabel),
    },
    gallery: {
      title: stringOr(gallery.title, defaultHomePageContent.gallery.title),
      images: defaultHomePageContent.gallery.images.map((fallback, index) =>
        imageFromRecord(Array.isArray(gallery.images) ? gallery.images[index] : null, fallback),
      ),
    },
  };
}

function collectImageMediaIds(content: HomePageContent) {
  return [
    content.hero.poster.mediaId,
    content.intro.image.mediaId,
    ...content.trust.factors.map((factor) => factor.iconImage.mediaId),
    ...content.partners.logos.map((logo) => logo.image.mediaId),
    ...content.gallery.images.map((image) => image.mediaId),
  ].filter((id): id is string => Boolean(id));
}

function resolveImage(image: HomeImage, mediaById: Map<string, { url: string; altText: string | null; displayName: string | null; fileName: string }>): HomeImage {
  if (!image.mediaId) {
    return image;
  }

  const media = mediaById.get(image.mediaId);

  if (!media) {
    return image;
  }

  return {
    ...image,
    url: media.url,
    alt: media.altText || media.displayName || image.alt || media.fileName,
  };
}

async function resolveMedia(content: HomePageContent): Promise<HomePageContent> {
  const mediaIds = Array.from(new Set(collectImageMediaIds(content)));

  if (!mediaIds.length) {
    return content;
  }

  const media = await prisma.media.findMany({
    where: {
      id: { in: mediaIds },
      status: MediaStatus.APPROVED,
    },
    select: {
      id: true,
      url: true,
      altText: true,
      displayName: true,
      fileName: true,
    },
  });
  const mediaById = new Map(media.map((item) => [item.id, item]));

  return {
    ...content,
    hero: { ...content.hero, poster: resolveImage(content.hero.poster, mediaById) },
    intro: { ...content.intro, image: resolveImage(content.intro.image, mediaById) },
    trust: {
      ...content.trust,
      factors: content.trust.factors.map((factor) => ({ ...factor, iconImage: resolveImage(factor.iconImage, mediaById) })),
    },
    partners: {
      ...content.partners,
      logos: content.partners.logos.map((logo) => ({ ...logo, image: resolveImage(logo.image, mediaById) })),
    },
    gallery: {
      ...content.gallery,
      images: content.gallery.images.map((image) => resolveImage(image, mediaById)),
    },
  };
}

export async function getHomePageContent() {
  const setting = await prisma.siteSetting.findUnique({
    where: { key: homePageSettingKey },
    select: { valueJson: true },
  });

  return resolveMedia(parseContentRecord(setting?.valueJson));
}

export function parseHomePageFormData(formData: FormData): HomePageValidationResult {
  const stats = parseStatsText(stringValue(formData, 'stats'));
  const trustFactorsMode = stringValue(formData, 'trustFactorsMode');
  const trustFactors = trustFactorsMode === 'fields'
    ? parseTrustFactorsFields(formData)
    : parseTrustFactorsText(stringValue(formData, 'trustFactors'));

  const content: HomePageContent = {
    hero: {
      poster: imageFromFormData(formData, 'heroPoster', defaultHomePageContent.hero.poster),
      videoUrl: stringValue(formData, 'heroVideoUrl') || defaultHomePageContent.hero.videoUrl,
    },
    intro: {
      eyebrow: stringValue(formData, 'introEyebrow') || defaultHomePageContent.intro.eyebrow,
      title: stringValue(formData, 'introTitle'),
      paragraphs: lines(stringValue(formData, 'introParagraphs')),
      image: imageFromFormData(formData, 'introImage', defaultHomePageContent.intro.image),
      quote: stringValue(formData, 'introQuote'),
      quoteAuthor: stringValue(formData, 'introQuoteAuthor'),
    },
    stats: stats.length ? stats : defaultHomePageContent.stats,
    programs: {
      title: stringValue(formData, 'programsTitle') || defaultHomePageContent.programs.title,
      description: stringValue(formData, 'programsDescription') || defaultHomePageContent.programs.description,
    },
    trust: {
      title: stringValue(formData, 'trustTitle') || defaultHomePageContent.trust.title,
      description: stringValue(formData, 'trustDescription') || defaultHomePageContent.trust.description,
      factors: trustFactorsMode === 'fields'
        ? trustFactors
        : trustFactors.length ? trustFactors : defaultHomePageContent.trust.factors,
    },
    partners: {
      title: stringValue(formData, 'partnersTitle') || defaultHomePageContent.partners.title,
      logos: parsePartnerLogosFields(formData),
    },
    campuses: {
      title: stringValue(formData, 'campusesTitle') || defaultHomePageContent.campuses.title,
      ctaLabel: stringValue(formData, 'campusesCtaLabel') || defaultHomePageContent.campuses.ctaLabel,
    },
    news: {
      title: stringValue(formData, 'newsTitle') || defaultHomePageContent.news.title,
      ctaLabel: stringValue(formData, 'newsCtaLabel') || defaultHomePageContent.news.ctaLabel,
    },
    gallery: {
      title: stringValue(formData, 'galleryTitle') || defaultHomePageContent.gallery.title,
      images: parseGalleryImages(formData, defaultHomePageContent.gallery.images),
    },
  };

  if (!content.intro.title || content.intro.paragraphs.length === 0) {
    return { ok: false, message: 'Intro title and at least one paragraph are required.' };
  }

  if (!content.intro.quote || !content.intro.quoteAuthor) {
    return { ok: false, message: 'Intro quote and quote author are required.' };
  }

  if (!content.hero.videoUrl) {
    return { ok: false, message: 'Hero video URL is required.' };
  }

  return { ok: true, content };
}

export async function saveHomePageContent(input: { content: HomePageContent; adminId: string }) {
  return prisma.siteSetting.upsert({
    where: { key: homePageSettingKey },
    update: {
      label: 'Home Page',
      group: 'home',
      valueType: SettingValueType.JSON,
      valueString: null,
      valueNumber: null,
      valueBoolean: null,
      valueJson: input.content,
      mediaId: null,
      isPublic: true,
      updatedById: input.adminId,
    },
    create: {
      key: homePageSettingKey,
      label: 'Home Page',
      group: 'home',
      valueType: SettingValueType.JSON,
      valueJson: input.content,
      valueString: null,
      isPublic: true,
      updatedById: input.adminId,
    },
  });
}
