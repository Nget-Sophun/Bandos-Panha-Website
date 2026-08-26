import { SettingValueType } from '../../../generated/prisma/client';

export type SiteSettingDefinition = {
  key: string;
  label: string;
  group: 'identity' | 'contact' | 'social' | 'seo';
  valueType: SettingValueType;
  inputType: 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'media';
  placeholder?: string;
};

export const siteSettingDefinitions: SiteSettingDefinition[] = [
  {
    key: 'school.display_name',
    label: 'School Display Name',
    group: 'identity',
    valueType: SettingValueType.STRING,
    inputType: 'text',
  },
  {
    key: 'contact.main_phone',
    label: 'Main Phone',
    group: 'contact',
    valueType: SettingValueType.STRING,
    inputType: 'tel',
    placeholder: '+855 23 888 999',
  },
  {
    key: 'contact.main_email',
    label: 'Main Email',
    group: 'contact',
    valueType: SettingValueType.STRING,
    inputType: 'email',
    placeholder: 'info@bandospanha.edu.kh',
  },
  {
    key: 'contact.map_url',
    label: 'Main Map Link',
    group: 'contact',
    valueType: SettingValueType.URL,
    inputType: 'url',
    placeholder: 'https://www.google.com/maps/...',
  },
  {
    key: 'social.facebook_url',
    label: 'Facebook Link',
    group: 'social',
    valueType: SettingValueType.URL,
    inputType: 'url',
    placeholder: 'https://www.facebook.com/...',
  },
  {
    key: 'social.telegram_url',
    label: 'Telegram Link',
    group: 'social',
    valueType: SettingValueType.URL,
    inputType: 'url',
    placeholder: 'https://t.me/...',
  },
  {
    key: 'social.youtube_url',
    label: 'YouTube Link',
    group: 'social',
    valueType: SettingValueType.URL,
    inputType: 'url',
    placeholder: 'https://www.youtube.com/...',
  },
  {
    key: 'social.instagram_url',
    label: 'Instagram Link',
    group: 'social',
    valueType: SettingValueType.URL,
    inputType: 'url',
    placeholder: 'https://www.instagram.com/...',
  },
  {
    key: 'seo.default_title',
    label: 'Meta Title',
    group: 'seo',
    valueType: SettingValueType.STRING,
    inputType: 'text',
  },
  {
    key: 'seo.default_description',
    label: 'Meta Description',
    group: 'seo',
    valueType: SettingValueType.STRING,
    inputType: 'textarea',
  },
  {
    key: 'seo.cover_image',
    label: 'Cover Image',
    group: 'seo',
    valueType: SettingValueType.MEDIA,
    inputType: 'media',
  },
];

export const siteSettingGroups = [
  { key: 'identity', title: 'School Identity' },
  { key: 'contact', title: 'Contact And Maps' },
  { key: 'social', title: 'Social Channels' },
  { key: 'seo', title: 'SEO Defaults' },
] as const;
