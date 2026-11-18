import { MediaStatus, SettingValueType } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';

export const aboutBandosPanhaSettingKey = 'about.bandos_panha_page';

export type AboutIconKey =
  | 'beaker'
  | 'building'
  | 'check'
  | 'cpu'
  | 'graduation'
  | 'handshake'
  | 'languages'
  | 'lightbulb'
  | 'map'
  | 'rocket'
  | 'scale'
  | 'shield'
  | 'trophy'
  | 'users';

export type AboutImage = {
  mediaId: string | null;
  url: string;
  alt: string;
};

const emptyIconImage: AboutImage = { mediaId: null, url: '', alt: '' };

export type AboutPageContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: AboutImage;
  };
  overview: {
    title: string;
    paragraphs: string[];
    image: AboutImage;
    badgeValue: string;
    badgeLabel: string;
  };
  stats: Array<{
    iconKey: AboutIconKey;
    iconImage: AboutImage;
    value: string;
    label: string;
  }>;
  missionVision: {
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    valuesTitle: string;
    values: Array<{
      iconKey: AboutIconKey;
      iconImage: AboutImage;
      title: string;
      description: string;
    }>;
  };
  philosophy: {
    title: string;
    body: string;
    image: AboutImage;
    pillars: Array<{
      iconKey: AboutIconKey;
      iconImage: AboutImage;
      title: string;
      description: string;
    }>;
  };
  curriculum: {
    title: string;
    intro: string;
    paths: Array<{
      title: string;
      description: string;
      image: AboutImage;
      overlay: 'black' | 'green' | 'gold';
    }>;
  };
  trust: {
    title: string;
    cards: Array<{
      iconKey: AboutIconKey;
      iconImage: AboutImage;
      title: string;
      description: string;
    }>;
  };
  timeline: {
    title: string;
    items: Array<{
      year: string;
      title: string;
      description: string;
      iconKey: AboutIconKey;
      iconImage: AboutImage;
      color: 'primary' | 'secondary';
    }>;
  };
};

const imageUrls = {
  hero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDWONzuHk8LIQqsWF45rSOsgFnyUNl_SxGxlLL7nb0z_roT0TTm3XDAVJXRlgaggfo9b_Xeqlz-ZJ1WxiMw6sXQM9stqD4JeQMsoQkumT-tPR_W-2tO7QJbAmhsfDkubaPBd3VM2TBRTc2NM8h1h5if0kRtU1eYUgdgODBtbAB-R4XEqkWGx49sKBo5NOCE0Bbc_AVO90M9S3KtmPbchRsbQlq2qp9lf_oVQBMjv6MzgQjJOo28kZ3q6DoIcqZutikat-N4w_zayro',
  overview:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCmLihjlqMHVHKSIvt6fSfg-7sqO5ZHV2jM3dvb5gcdsX5YjbYRRZudb2pHzpGM3E8o-HxRWddgWoaiVgb9zVPGXwukp6Y33-07d421kyWpeCYR_kOp4eiIcX4QI_raJVOLVjT9iY4R3Cp8CdspW6Se3XEbiaj_quWq77x0rAASBLbk3Cgc8Yqon1_OpdNaiz_ZO4AzADWZ1HelFo7NvXV0wdNykp-X6O5M2rNq3sKNMjhWFFdXtbZsJ1rQHiCHR9ad0i_pJ2FArhY',
  philosophy:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB0jG5KqkH9_JZ4_6LmrAx3Fx71uBtMFRNdzTgDtbS1Ykrkh0QN0KUCK5r3boQ9t2b52lMWNCiI95OzlNzRKj_QyhBQ_heJtEtnNzpjDdaK-E7EGaKzGRbBMAVtUQ_pnqV8IKjJQYlr5aQropdJabTWm1JkJ8JSoh28FyQRjv5FHgcLzNQW6ZNyOEWZiPSl6Ad62vB4yVt1_tquXnJoHuuKdukuYTP_yKicHBQ5YueYvZnjIAXPE1nSdkct05OKhzvGdZyqK2rsnAA',
  khmer:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCEpnb9TckxZI7_Ffe28wmFecV1vdJyJTYpHpF6vQqczZXQJ6ONT-Z1W65rvfzOvtV8x6bXFbF3X_jBUTb5bkBo5jSzNJngUPFqTOy-CH3W63mjS3t2eaHBzzOAwHRdF7HTcXhvfgUV08DMWXcOmwEDLxXu1lY4Qm4LOV2NDV1HeEWBr9Yl5pI4eCZVqXgB420cRgiyfzEw5azF3ChsnzMfoZDErc9S4PbDZv6j-Gk5fDRSiBtCGwsAqA-Fbk1mD_ePznXl6IgMXbo',
  english:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB694LMV5_wlq71haaEsRawRAr8Cs1c6inuvEVZYsoFg3v9WiW6CbwqxDDVSIwDf60tnU50JSGMMdhN4vjXJTets4hrubRfiESkwMI5X0BsopP5cCrbTg9q8PL5lCzb0VQXqvvt66htqUxP4fzf4f7NdAWSY3iBuRM86dIxhhsJNow6345erYUlS9mY-d0K8hWsx0Cs612gEXcQYKxnI1oX00LP6EuJEOUnlZD2QkxBel9bHllNI7tzdBLKOZbZOA7UXSQ9wn0sGlk',
  mandarin:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD9tLtbdHfDBteJ0N3Kp4maGf8pUuzZ5b_tjyHH24xzONhM7dhnX69kMhZ5TbYtV0WkpxKnXZz9AwXbG9SoLaGFx-QX9DsrbASlfmdiMEESToIs4DbGQkdb5Zm7tTcPACmxW7GS7K2LBw6tC4y6xvbTUZuavWm7_f8sqaV8plla2U7_Gm_46-OuJLmFFpYHZrHnz0dTr07Q_nRxFdYQcwmPQkCGSD7CjSgPdW1vSFB8HDSZng8yxAN0HUV0oEmyIUeMcSDpTqYf4ts',
};

export const defaultAboutPageContent: AboutPageContent = {
  hero: {
    eyebrow: 'Since 2005',
    title: 'About Bandos Panha',
    description: 'Discover our vision, values, and commitment to excellence in the pursuit of knowledge.',
    image: { mediaId: null, url: imageUrls.hero, alt: 'Library' },
  },
  overview: {
    title: 'A Legacy of Academic Integrity and Cambodian Cultural Heritage',
    paragraphs: [
      'Bandos Panha Educational Institution stands as a beacon of intellectual growth in Cambodia. For nearly two decades, we have dedicated ourselves to curating an educational environment that balances global standards with deep local roots.',
      'Our curriculum is designed not just to transmit information, but to foster critical thinking, ethical leadership, and a lifelong passion for discovery in every student who enters our halls.',
    ],
    image: { mediaId: null, url: imageUrls.overview, alt: 'Heritage Sculpture' },
    badgeValue: '19+',
    badgeLabel: 'Years of Excellence',
  },
  stats: [
    { iconKey: 'map', iconImage: emptyIconImage, value: '9', label: 'Premium Campuses' },
    { iconKey: 'languages', iconImage: emptyIconImage, value: 'Trilingual', label: 'Khmer, English, & Chinese' },
    { iconKey: 'users', iconImage: emptyIconImage, value: '5000+', label: 'Active Students' },
  ],
  missionVision: {
    visionTitle: 'Our Vision',
    visionBody: 'To be the most respected curator of knowledge in Southeast Asia, shaping future leaders through a fusion of tradition and innovation.',
    missionTitle: 'Our Mission',
    missionBody: 'Empowering students with multilingual proficiency and robust moral character to thrive in a complex global society.',
    valuesTitle: 'Core Values',
    values: [
      { iconKey: 'check', iconImage: emptyIconImage, title: 'Academic Integrity', description: 'Upholding the highest standards of truth and honesty.' },
      { iconKey: 'scale', iconImage: emptyIconImage, title: 'Cultural Respect', description: 'Nurturing pride in Cambodian identity.' },
      { iconKey: 'lightbulb', iconImage: emptyIconImage, title: 'Innovative Spirit', description: 'Always seeking new paths to understanding.' },
    ],
  },
  philosophy: {
    title: 'The Holistic Growth Philosophy',
    body: "We believe education is more than just grades; it's the development of the 'Whole Child'. At Bandos Panha, we focus on emotional intelligence, physical health, and creative expression alongside rigorous academic study.",
    image: { mediaId: null, url: imageUrls.philosophy, alt: 'Philosophy' },
    pillars: [
      { iconKey: 'lightbulb', iconImage: emptyIconImage, title: 'Analytical Minds', description: 'Focus on critical thinking and problem-solving skills.' },
      { iconKey: 'handshake', iconImage: emptyIconImage, title: 'Kind Hearts', description: 'Developing empathy and social responsibility.' },
    ],
  },
  curriculum: {
    title: 'Our Three Curriculum Paths',
    intro: 'Tailored learning journeys designed to give students a competitive edge in domestic and international spheres.',
    paths: [
      {
        title: 'Khmer National Curriculum',
        description: 'Deeply rooted in the Ministry of Education standards, enriched with our own academic rigor.',
        image: { mediaId: null, url: imageUrls.khmer, alt: 'Khmer Curriculum' },
        overlay: 'black',
      },
      {
        title: 'English Immersion',
        description: 'International standards for global communication excellence.',
        image: { mediaId: null, url: imageUrls.english, alt: 'English Immersion' },
        overlay: 'green',
      },
      {
        title: 'Mandarin Chinese',
        description: "Unlocking opportunities in the region's dynamic economy.",
        image: { mediaId: null, url: imageUrls.mandarin, alt: 'Mandarin Chinese' },
        overlay: 'gold',
      },
    ],
  },
  trust: {
    title: 'Why Parents Trust Bandos Panha',
    cards: [
      { iconKey: 'graduation', iconImage: emptyIconImage, title: 'Qualified Faculty', description: 'Teachers are subject-matter experts with regular pedagogical training.' },
      { iconKey: 'shield', iconImage: emptyIconImage, title: 'Safe Environment', description: '24/7 security and health protocols to ensure child well-being.' },
      { iconKey: 'beaker', iconImage: emptyIconImage, title: 'Modern Facilities', description: 'Advanced labs, sports courts, and digital library resources.' },
      { iconKey: 'handshake', iconImage: emptyIconImage, title: 'Strong Community', description: 'Active parent-teacher associations and regular progress reporting.' },
    ],
  },
  timeline: {
    title: 'Our Journey of Growth',
    items: [
      {
        year: '2005',
        title: 'Foundation Year',
        description: 'Bandos Panha opened its first campus in Phnom Penh with a vision for educational reform.',
        iconKey: 'trophy',
        iconImage: emptyIconImage,
        color: 'secondary',
      },
      {
        year: '2012',
        title: 'Expansion Milestone',
        description: 'Successfully launched our 5th campus and integrated the Chinese Language track.',
        iconKey: 'building',
        iconImage: emptyIconImage,
        color: 'primary',
      },
      {
        year: '2024',
        title: 'Digital Transformation',
        description: 'Opening our 9th campus featuring a fully digitized Smart Learning Lab.',
        iconKey: 'cpu',
        iconImage: emptyIconImage,
        color: 'primary',
      },
    ],
  },
};

export type AboutPageValidationResult = { ok: true; content: AboutPageContent } | { ok: false; message: string };

const iconKeys: AboutIconKey[] = [
  'beaker',
  'building',
  'check',
  'cpu',
  'graduation',
  'handshake',
  'languages',
  'lightbulb',
  'map',
  'rocket',
  'scale',
  'shield',
  'trophy',
  'users',
];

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

function stringValueOr(value: unknown, fallback: string) {
  return typeof value === 'string' ? value : fallback;
}

function nullableString(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function safeIconKey(value: unknown, fallback: AboutIconKey): AboutIconKey {
  return typeof value === 'string' && iconKeys.includes(value as AboutIconKey) ? (value as AboutIconKey) : fallback;
}

function safeOverlay(value: unknown, fallback: 'black' | 'green' | 'gold') {
  return value === 'green' || value === 'gold' || value === 'black' ? value : fallback;
}

function safeTimelineColor(value: unknown, fallback: 'primary' | 'secondary') {
  return value === 'secondary' || value === 'primary' ? value : fallback;
}

function imageFromRecord(value: unknown, fallback: AboutImage): AboutImage {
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

function imageFromFormData(formData: FormData, prefix: string, fallback: AboutImage): AboutImage {
  return {
    mediaId: nullableString(stringValue(formData, `${prefix}MediaId`)),
    url: stringValue(formData, `${prefix}Url`) || fallback.url,
    alt: fallback.alt,
  };
}

function iconImageFromMediaId(mediaId: unknown): AboutImage {
  return {
    ...emptyIconImage,
    mediaId: nullableString(mediaId),
  };
}

function stringArray(value: unknown, fallback: string[]) {
  if (!Array.isArray(value)) {
    return fallback;
  }

  const values = value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);

  return values.length ? values : fallback;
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
      const [iconKey, statValue, label] = splitLine(line);
      return statValue && label ? { iconKey: safeIconKey(iconKey, 'check'), iconImage: emptyIconImage, value: statValue, label } : null;
    })
    .filter((item): item is AboutPageContent['stats'][number] => Boolean(item));
}

function parseValuesText(value: string) {
  return lines(value)
    .map((line) => {
      const [iconKey, title, description] = splitLine(line);
      return title || description ? { iconKey: safeIconKey(iconKey, 'check'), iconImage: emptyIconImage, title: title ?? '', description: description ?? '' } : null;
    })
    .filter((item): item is AboutPageContent['missionVision']['values'][number] => Boolean(item));
}

function parsePillarsText(value: string) {
  return lines(value)
    .map((line) => {
      const parts = splitLine(line);
      const [iconKey, title, description] = parts.length > 2 ? parts : ['lightbulb', parts[0], parts[1]];
      return title && description ? { iconKey: safeIconKey(iconKey, 'lightbulb'), iconImage: emptyIconImage, title, description } : null;
    })
    .filter((item): item is AboutPageContent['philosophy']['pillars'][number] => Boolean(item));
}

function parseTrustCardsText(value: string) {
  return lines(value)
    .map((line) => {
      const [iconKey, title, description] = splitLine(line);
      return title && description ? { iconKey: safeIconKey(iconKey, 'check'), iconImage: emptyIconImage, title, description } : null;
    })
    .filter((item): item is AboutPageContent['trust']['cards'][number] => Boolean(item));
}

function parseTimelineText(value: string) {
  return lines(value)
    .map((line) => {
      const parts = splitLine(line);
      if (parts.length >= 3) {
        const [year, title, description, iconKey, color] = parts;
        return year && description
          ? {
              year,
              title: title ?? '',
              description,
              iconKey: safeIconKey(iconKey, 'trophy'),
              iconImage: emptyIconImage,
              color: safeTimelineColor(color, 'primary'),
            }
          : null;
      }

      if (parts.length === 2) {
        const [year, description] = parts;
        return year && description
          ? {
              year,
              title: '',
              description,
              iconKey: 'trophy',
              iconImage: emptyIconImage,
              color: 'primary',
            }
          : null;
      }

      return null;
    })
    .filter((item): item is AboutPageContent['timeline']['items'][number] => Boolean(item));
}

function parseStatsFields(formData: FormData) {
  const iconKeys = stringArrayPreserveEmpty(formData, 'statIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'statIconMediaId');
  const values = stringArrayPreserveEmpty(formData, 'statValue');
  const labels = stringArrayPreserveEmpty(formData, 'statLabel');
  const count = Math.max(iconKeys.length, iconMediaIds.length, values.length, labels.length);

  return Array.from({ length: count }, (_, index) => {
    const value = values[index] ?? '';
    const label = labels[index] ?? '';

    return value && label
      ? { iconKey: safeIconKey(iconKeys[index], 'check'), iconImage: iconImageFromMediaId(iconMediaIds[index]), value, label }
      : null;
  }).filter((item): item is AboutPageContent['stats'][number] => Boolean(item));
}

function parseValuesFields(formData: FormData) {
  const iconKeys = stringArrayPreserveEmpty(formData, 'valueIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'valueIconMediaId');
  const titles = stringArrayPreserveEmpty(formData, 'valueTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'valueDescription');
  const count = Math.max(iconKeys.length, iconMediaIds.length, titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title || description
      ? { iconKey: safeIconKey(iconKeys[index], 'check'), iconImage: iconImageFromMediaId(iconMediaIds[index]), title, description }
      : null;
  }).filter((item): item is AboutPageContent['missionVision']['values'][number] => Boolean(item));
}

function parsePillarsFields(formData: FormData) {
  const iconKeys = stringArrayPreserveEmpty(formData, 'pillarIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'pillarIconMediaId');
  const titles = stringArrayPreserveEmpty(formData, 'pillarTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'pillarDescription');
  const count = Math.max(iconKeys.length, iconMediaIds.length, titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title && description
      ? { iconKey: safeIconKey(iconKeys[index], 'lightbulb'), iconImage: iconImageFromMediaId(iconMediaIds[index]), title, description }
      : null;
  }).filter((item): item is AboutPageContent['philosophy']['pillars'][number] => Boolean(item));
}

function parseTrustCardsFields(formData: FormData) {
  const iconKeys = stringArrayPreserveEmpty(formData, 'trustCardIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'trustCardIconMediaId');
  const titles = stringArrayPreserveEmpty(formData, 'trustCardTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'trustCardDescription');
  const count = Math.max(iconKeys.length, iconMediaIds.length, titles.length, descriptions.length);

  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return title && description
      ? { iconKey: safeIconKey(iconKeys[index], 'check'), iconImage: iconImageFromMediaId(iconMediaIds[index]), title, description }
      : null;
  }).filter((item): item is AboutPageContent['trust']['cards'][number] => Boolean(item));
}

function parseTimelineFields(formData: FormData) {
  const years = stringArrayPreserveEmpty(formData, 'timelineItemYear');
  const titles = stringArrayPreserveEmpty(formData, 'timelineItemTitle');
  const descriptions = stringArrayPreserveEmpty(formData, 'timelineItemDescription');
  const iconKeys = stringArrayPreserveEmpty(formData, 'timelineItemIconKey');
  const iconMediaIds = stringArrayPreserveEmpty(formData, 'timelineItemIconMediaId');
  const colors = stringArrayPreserveEmpty(formData, 'timelineItemColor');
  const count = Math.max(years.length, titles.length, descriptions.length, iconKeys.length, iconMediaIds.length, colors.length);

  return Array.from({ length: count }, (_, index) => {
    const year = years[index] ?? '';
    const title = titles[index] ?? '';
    const description = descriptions[index] ?? '';

    return year && description
      ? {
          year,
          title,
          description,
          iconKey: safeIconKey(iconKeys[index], 'trophy'),
          iconImage: iconImageFromMediaId(iconMediaIds[index]),
          color: safeTimelineColor(colors[index], 'primary'),
        }
      : null;
  }).filter((item): item is AboutPageContent['timeline']['items'][number] => Boolean(item));
}

function parseCurriculumPaths(formData: FormData, fallback: AboutPageContent['curriculum']['paths']) {
  return fallback.map((path, index) => ({
    title: stringValue(formData, `curriculumPath${index}Title`) || path.title,
    description: stringValue(formData, `curriculumPath${index}Description`) || path.description,
    image: imageFromFormData(formData, `curriculumPath${index}Image`, path.image),
    overlay: safeOverlay(stringValue(formData, `curriculumPath${index}Overlay`), path.overlay),
  }));
}

function parseContentRecord(value: unknown): AboutPageContent {
  if (!value || typeof value !== 'object') {
    return defaultAboutPageContent;
  }

  const record = value as Record<string, unknown>;
  const hero = (record.hero ?? {}) as Record<string, unknown>;
  const overview = (record.overview ?? {}) as Record<string, unknown>;
  const missionVision = (record.missionVision ?? {}) as Record<string, unknown>;
  const philosophy = (record.philosophy ?? {}) as Record<string, unknown>;
  const curriculum = (record.curriculum ?? {}) as Record<string, unknown>;
  const trust = (record.trust ?? {}) as Record<string, unknown>;
  const timeline = (record.timeline ?? {}) as Record<string, unknown>;
  const defaultPaths = defaultAboutPageContent.curriculum.paths;

  return {
    hero: {
      eyebrow: stringOr(hero.eyebrow, defaultAboutPageContent.hero.eyebrow),
      title: stringOr(hero.title, defaultAboutPageContent.hero.title),
      description: stringOr(hero.description, defaultAboutPageContent.hero.description),
      image: imageFromRecord(hero.image, defaultAboutPageContent.hero.image),
    },
    overview: {
      title: stringOr(overview.title, defaultAboutPageContent.overview.title),
      paragraphs: stringArray(overview.paragraphs, defaultAboutPageContent.overview.paragraphs),
      image: imageFromRecord(overview.image, defaultAboutPageContent.overview.image),
      badgeValue: stringOr(overview.badgeValue, defaultAboutPageContent.overview.badgeValue),
      badgeLabel: stringOr(overview.badgeLabel, defaultAboutPageContent.overview.badgeLabel),
    },
    stats: Array.isArray(record.stats)
      ? record.stats.map((item, index) => {
          const stat = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
          const fallback = defaultAboutPageContent.stats[index] ?? defaultAboutPageContent.stats[0];
          return {
            iconKey: safeIconKey(stat.iconKey, fallback.iconKey),
            iconImage: imageFromRecord(stat.iconImage, fallback.iconImage),
            value: stringOr(stat.value, fallback.value),
            label: stringOr(stat.label, fallback.label),
          };
        })
      : defaultAboutPageContent.stats,
    missionVision: {
      visionTitle: stringValueOr(missionVision.visionTitle, defaultAboutPageContent.missionVision.visionTitle),
      visionBody: stringValueOr(missionVision.visionBody, defaultAboutPageContent.missionVision.visionBody),
      missionTitle: stringValueOr(missionVision.missionTitle, defaultAboutPageContent.missionVision.missionTitle),
      missionBody: stringValueOr(missionVision.missionBody, defaultAboutPageContent.missionVision.missionBody),
      valuesTitle: stringValueOr(missionVision.valuesTitle, defaultAboutPageContent.missionVision.valuesTitle),
      values: Array.isArray(missionVision.values)
        ? missionVision.values
            .map((item) => {
              const value = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
              return {
                iconKey: safeIconKey(value.iconKey, 'check'),
                iconImage: imageFromRecord(value.iconImage, emptyIconImage),
                title: typeof value.title === 'string' ? value.title : '',
                description: typeof value.description === 'string' ? value.description : '',
              };
            })
            .filter((item) => item.title || item.description)
        : defaultAboutPageContent.missionVision.values,
    },
    philosophy: {
      title: stringOr(philosophy.title, defaultAboutPageContent.philosophy.title),
      body: stringOr(philosophy.body, defaultAboutPageContent.philosophy.body),
      image: imageFromRecord(philosophy.image, defaultAboutPageContent.philosophy.image),
      pillars: Array.isArray(philosophy.pillars)
        ? philosophy.pillars.map((item, index) => {
            const pillar = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
            const fallback = defaultAboutPageContent.philosophy.pillars[index] ?? defaultAboutPageContent.philosophy.pillars[0];
            return {
              iconKey: safeIconKey(pillar.iconKey, fallback.iconKey),
              iconImage: imageFromRecord(pillar.iconImage, fallback.iconImage),
              title: stringOr(pillar.title, fallback.title),
              description: stringOr(pillar.description, fallback.description),
            };
          })
        : defaultAboutPageContent.philosophy.pillars,
    },
    curriculum: {
      title: stringOr(curriculum.title, defaultAboutPageContent.curriculum.title),
      intro: stringOr(curriculum.intro, defaultAboutPageContent.curriculum.intro),
      paths: Array.isArray(curriculum.paths) && curriculum.paths.length
        ? curriculum.paths.map((item, index) => {
            const path = item as Record<string, unknown>;
            const fallback = defaultPaths[index] ?? defaultPaths[0];
            return {
              title: stringOr(path.title, fallback.title),
              description: stringOr(path.description, fallback.description),
              image: imageFromRecord(path.image, fallback.image),
              overlay: safeOverlay(path.overlay, fallback.overlay),
            };
          })
        : defaultPaths,
    },
    trust: {
      title: stringOr(trust.title, defaultAboutPageContent.trust.title),
      cards: Array.isArray(trust.cards)
        ? trust.cards.map((item, index) => {
            const card = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
            const fallback = defaultAboutPageContent.trust.cards[index] ?? defaultAboutPageContent.trust.cards[0];
            return {
              iconKey: safeIconKey(card.iconKey, fallback.iconKey),
              iconImage: imageFromRecord(card.iconImage, fallback.iconImage),
              title: stringOr(card.title, fallback.title),
              description: stringOr(card.description, fallback.description),
            };
          })
        : defaultAboutPageContent.trust.cards,
    },
    timeline: {
      title: stringOr(timeline.title, defaultAboutPageContent.timeline.title),
      items: Array.isArray(timeline.items)
        ? timeline.items.map((item, index) => {
            const timelineItem = item && typeof item === 'object' ? (item as Record<string, unknown>) : {};
            const fallback = defaultAboutPageContent.timeline.items[index] ?? defaultAboutPageContent.timeline.items[0];
            const rawTitle = typeof timelineItem.title === 'string' ? timelineItem.title.trim() : (fallback?.title ?? '');
            const title = rawTitle === '""' || rawTitle === '\"\"' ? '' : rawTitle;

            return {
              year: stringOr(timelineItem.year, fallback.year),
              title,
              description: stringOr(timelineItem.description, fallback.description),
              iconKey: safeIconKey(timelineItem.iconKey, fallback.iconKey),
              iconImage: imageFromRecord(timelineItem.iconImage, fallback.iconImage),
              color: safeTimelineColor(timelineItem.color, fallback.color),
            };
          })
        : defaultAboutPageContent.timeline.items,
    },
  };
}

function collectImageMediaIds(content: AboutPageContent) {
  return [
    content.hero.image.mediaId,
    content.overview.image.mediaId,
    ...content.stats.map((stat) => stat.iconImage.mediaId),
    ...content.missionVision.values.map((value) => value.iconImage.mediaId),
    content.philosophy.image.mediaId,
    ...content.philosophy.pillars.map((pillar) => pillar.iconImage.mediaId),
    ...content.curriculum.paths.map((path) => path.image.mediaId),
    ...content.trust.cards.map((card) => card.iconImage.mediaId),
    ...content.timeline.items.map((item) => item.iconImage.mediaId),
  ].filter((id): id is string => Boolean(id));
}

function resolveImage(image: AboutImage, mediaById: Map<string, { url: string; altText: string | null; displayName: string | null; fileName: string }>): AboutImage {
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

async function resolveMedia(content: AboutPageContent): Promise<AboutPageContent> {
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
    hero: { ...content.hero, image: resolveImage(content.hero.image, mediaById) },
    overview: { ...content.overview, image: resolveImage(content.overview.image, mediaById) },
    stats: content.stats.map((stat) => ({ ...stat, iconImage: resolveImage(stat.iconImage, mediaById) })),
    missionVision: {
      ...content.missionVision,
      values: content.missionVision.values.map((value) => ({ ...value, iconImage: resolveImage(value.iconImage, mediaById) })),
    },
    philosophy: {
      ...content.philosophy,
      image: resolveImage(content.philosophy.image, mediaById),
      pillars: content.philosophy.pillars.map((pillar) => ({ ...pillar, iconImage: resolveImage(pillar.iconImage, mediaById) })),
    },
    curriculum: {
      ...content.curriculum,
      paths: content.curriculum.paths.map((path) => ({
        ...path,
        image: resolveImage(path.image, mediaById),
      })),
    },
    trust: {
      ...content.trust,
      cards: content.trust.cards.map((card) => ({ ...card, iconImage: resolveImage(card.iconImage, mediaById) })),
    },
    timeline: {
      ...content.timeline,
      items: content.timeline.items.map((item) => ({ ...item, iconImage: resolveImage(item.iconImage, mediaById) })),
    },
  };
}

export async function getAboutBandosPanhaContent() {
  const setting = await prisma.siteSetting.findUnique({
    where: { key: aboutBandosPanhaSettingKey },
    select: { valueJson: true },
  });

  return resolveMedia(parseContentRecord(setting?.valueJson));
}

export function parseAboutPageFormData(formData: FormData): AboutPageValidationResult {
  const statsMode = stringValue(formData, 'statsMode');
  const valuesMode = stringValue(formData, 'valuesMode');
  const pillarsMode = stringValue(formData, 'pillarsMode');
  const trustCardsMode = stringValue(formData, 'trustCardsMode');
  const timelineItemsMode = stringValue(formData, 'timelineItemsMode');
  const stats = statsMode === 'fields' ? parseStatsFields(formData) : parseStatsText(stringValue(formData, 'stats'));
  const values = valuesMode === 'fields' ? parseValuesFields(formData) : parseValuesText(stringValue(formData, 'values'));
  const pillars = pillarsMode === 'fields' ? parsePillarsFields(formData) : parsePillarsText(stringValue(formData, 'pillars'));
  const trustCards = trustCardsMode === 'fields' ? parseTrustCardsFields(formData) : parseTrustCardsText(stringValue(formData, 'trustCards'));
  const timelineItems = timelineItemsMode === 'fields' ? parseTimelineFields(formData) : parseTimelineText(stringValue(formData, 'timelineItems'));

  const content: AboutPageContent = {
    hero: {
      eyebrow: stringValue(formData, 'heroEyebrow') || defaultAboutPageContent.hero.eyebrow,
      title: stringValue(formData, 'heroTitle'),
      description: stringValue(formData, 'heroDescription'),
      image: imageFromFormData(formData, 'heroImage', defaultAboutPageContent.hero.image),
    },
    overview: {
      title: stringValue(formData, 'overviewTitle'),
      paragraphs: lines(stringValue(formData, 'overviewParagraphs')),
      image: imageFromFormData(formData, 'overviewImage', defaultAboutPageContent.overview.image),
      badgeValue: stringValue(formData, 'overviewBadgeValue') || defaultAboutPageContent.overview.badgeValue,
      badgeLabel: stringValue(formData, 'overviewBadgeLabel') || defaultAboutPageContent.overview.badgeLabel,
    },
    stats: statsMode === 'fields' ? stats : stats.length ? stats : defaultAboutPageContent.stats,
    missionVision: {
      visionTitle: stringValue(formData, 'visionTitle'),
      visionBody: stringValue(formData, 'visionBody'),
      missionTitle: stringValue(formData, 'missionTitle'),
      missionBody: stringValue(formData, 'missionBody'),
      valuesTitle: stringValue(formData, 'valuesTitle'),
      values: valuesMode === 'fields' ? values : (stringValue(formData, 'values').trim() ? values : []),
    },
    philosophy: {
      title: stringValue(formData, 'philosophyTitle'),
      body: stringValue(formData, 'philosophyBody'),
      image: imageFromFormData(formData, 'philosophyImage', defaultAboutPageContent.philosophy.image),
      pillars: pillarsMode === 'fields' ? pillars : pillars.length ? pillars : defaultAboutPageContent.philosophy.pillars,
    },
    curriculum: {
      title: stringValue(formData, 'curriculumTitle'),
      intro: stringValue(formData, 'curriculumIntro'),
      paths: parseCurriculumPaths(formData, defaultAboutPageContent.curriculum.paths),
    },
    trust: {
      title: stringValue(formData, 'trustTitle'),
      cards: trustCardsMode === 'fields' ? trustCards : trustCards.length ? trustCards : defaultAboutPageContent.trust.cards,
    },
    timeline: {
      title: stringValue(formData, 'timelineTitle') || defaultAboutPageContent.timeline.title,
      items: timelineItemsMode === 'fields' ? timelineItems : timelineItems.length ? timelineItems : defaultAboutPageContent.timeline.items,
    },
  };

  if (!content.hero.title || !content.hero.description) {
    return { ok: false, message: 'Hero title and description are required.' };
  }

  if (!content.overview.title || content.overview.paragraphs.length === 0) {
    return { ok: false, message: 'Overview title and at least one paragraph are required.' };
  }

  if (!content.philosophy.title || !content.philosophy.body) {
    return { ok: false, message: 'Philosophy title and body are required.' };
  }

  if (!content.curriculum.title || !content.curriculum.intro) {
    return { ok: false, message: 'Curriculum title and intro are required.' };
  }

  if (!content.trust.title || !content.timeline.title) {
    return { ok: false, message: 'Trust and timeline section titles are required.' };
  }

  return { ok: true, content };
}

export async function saveAboutPageContent(input: { content: AboutPageContent; adminId: string }) {
  return prisma.siteSetting.upsert({
    where: { key: aboutBandosPanhaSettingKey },
    update: {
      label: 'About Bandos Panha Page',
      group: 'about',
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
      key: aboutBandosPanhaSettingKey,
      label: 'About Bandos Panha Page',
      group: 'about',
      valueType: SettingValueType.JSON,
      valueJson: input.content,
      valueString: null,
      isPublic: true,
      updatedById: input.adminId,
    },
  });
}
