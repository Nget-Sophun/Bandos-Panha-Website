import { MediaStatus } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';

export type PublicSiteSocialImage = {
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
};

export type PublicSiteSettings = {
  displayName: string;
  mainPhone: string;
  mainEmail: string;
  mapUrl: string;
  facebookUrl: string;
  telegramUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  seoTitle: string;
  seoDescription: string;
  seoCoverImage: PublicSiteSocialImage | null;
};

const fallbackSettings: PublicSiteSettings = {
  displayName: 'Bandos Panha International School',
  mainPhone: '+855 23 888 999',
  mainEmail: 'info@bandospanha.edu.kh',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bandos%20Panha%20International%20School%20Phnom%20Penh',
  facebookUrl: '/contact',
  telegramUrl: '/contact',
  youtubeUrl: '/contact',
  instagramUrl: '/contact',
  seoTitle: 'Bandos Panha International School',
  seoDescription:
    'Bandos Panha International School presents academic excellence, multilingual learning, admissions, campuses, news, and student life in Cambodia.',
  seoCoverImage: null,
};

const settingKeyMap = {
  displayName: 'school.display_name',
  mainPhone: 'contact.main_phone',
  mainEmail: 'contact.main_email',
  mapUrl: 'contact.map_url',
  facebookUrl: 'social.facebook_url',
  telegramUrl: 'social.telegram_url',
  youtubeUrl: 'social.youtube_url',
  instagramUrl: 'social.instagram_url',
  seoTitle: 'seo.default_title',
  seoDescription: 'seo.default_description',
  seoCoverImage: 'seo.cover_image',
} as const;

export function fallbackPublicSiteSettings() {
  return fallbackSettings;
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  const settings = await prisma.siteSetting.findMany({
    where: {
      isPublic: true,
      key: {
        in: Object.values(settingKeyMap),
      },
    },
    select: {
      key: true,
      valueString: true,
      media: {
        select: {
          altText: true,
          displayName: true,
          fileName: true,
          height: true,
          mimeType: true,
          status: true,
          url: true,
          width: true,
        },
      },
    },
  });
  const settingByKey = new Map(settings.map((setting) => [setting.key, setting]));
  const values = new Map(settings.map((setting) => [setting.key, setting.valueString?.trim() || '']));
  const coverImage = settingByKey.get(settingKeyMap.seoCoverImage)?.media;
  const seoCoverImage =
    coverImage?.status === MediaStatus.APPROVED && coverImage.mimeType.startsWith('image/')
      ? {
          url: coverImage.url,
          alt: coverImage.altText ?? coverImage.displayName ?? coverImage.fileName,
          width: coverImage.width,
          height: coverImage.height,
        }
      : fallbackSettings.seoCoverImage;

  return {
    displayName: values.get(settingKeyMap.displayName) || fallbackSettings.displayName,
    mainPhone: values.get(settingKeyMap.mainPhone) || fallbackSettings.mainPhone,
    mainEmail: values.get(settingKeyMap.mainEmail) || fallbackSettings.mainEmail,
    mapUrl: values.get(settingKeyMap.mapUrl) || fallbackSettings.mapUrl,
    facebookUrl: values.get(settingKeyMap.facebookUrl) || fallbackSettings.facebookUrl,
    telegramUrl: values.get(settingKeyMap.telegramUrl) || fallbackSettings.telegramUrl,
    youtubeUrl: values.get(settingKeyMap.youtubeUrl) || fallbackSettings.youtubeUrl,
    instagramUrl: values.get(settingKeyMap.instagramUrl) || fallbackSettings.instagramUrl,
    seoTitle: values.get(settingKeyMap.seoTitle) || values.get(settingKeyMap.displayName) || fallbackSettings.seoTitle,
    seoDescription: values.get(settingKeyMap.seoDescription) || fallbackSettings.seoDescription,
    seoCoverImage,
  };
}
