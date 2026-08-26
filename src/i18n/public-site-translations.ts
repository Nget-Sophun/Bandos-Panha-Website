export type PublicLocale = 'en' | 'km';

export const publicLocales: Array<{
  code: PublicLocale;
  label: string;
  shortLabel: string;
  htmlLang: string;
}> = [
  { code: 'en', label: 'English', shortLabel: 'EN', htmlLang: 'en' },
  { code: 'km', label: 'Khmer', shortLabel: 'KH', htmlLang: 'km' },
];

export const defaultPublicLocale: PublicLocale = 'en';

export const publicLanguageStorageKey = 'bandos-panha-public-language';

// Khmer values intentionally mirror English for now.
// Translate values here part by part; any missing key safely falls back to the English text rendered by the page.
export const defaultKhmerTranslations: Record<string, string> = {
  'About Bandos Panha': 'About Bandos Panha',
  'About School': 'About School',
  Admission: 'Admission',
  'Admissions & Registrar': 'Admissions & Registrar',
  'All Campuses': 'All Campuses',
  'Articles and notices': 'Articles and notices',
  'Award & Certification': 'Award & Certification',
  'Award Ceremony': 'Award Ceremony',
  Campuses: 'Campuses',
  'Chinese Education': 'Chinese Education',
  'Chinese General Education': 'Chinese General Education',
  'Contact Details': 'Contact Details',
  'Contact Us': 'Contact Us',
  'Core Program': 'Core Program',
  'Core Programs': 'Core Programs',
  'English General Education': 'English General Education',
  English: 'English',
  'Explore all published campuses': 'Explore all published campuses',
  'Featured campuses will appear here once published.': 'Featured campuses will appear here once published.',
  'Government and Staff': 'Government and Staff',
  Home: 'Home',
  Khmer: 'Khmer',
  'Khmer General Education': 'Khmer General Education',
  'Learn More': 'Learn More',
  'News & Events': 'News & Events',
  'News & Updates': 'News & Updates',
  'Open Menu': 'Open Menu',
  'Open main map': 'Open main map',
  'Our Campuses:': 'Our Campuses:',
  'Policies & Term Condition': 'Policies & Term Condition',
  'Privacy Policy': 'Privacy Policy',
  Programs: 'Programs',
  'Published academic programs will appear here once they are available.':
    'Published academic programs will appear here once they are available.',
  'Published news and events will appear here once they are available.':
    'Published news and events will appear here once they are available.',
  'Read Full Story': 'Read Full Story',
  Resources: 'Resources',
  'School Calendar': 'School Calendar',
  'See All News': 'See All News',
  'Switch language': 'Switch language',
  'Terms & Conditions': 'Terms & Conditions',
  'Tuition Fee': 'Tuition Fee',
  'View All Campuses': 'View All Campuses',
  'View campuses': 'View campuses',
};

export function normalizeTranslationKey(text: string) {
  return text.trim().replace(/\s+/g, ' ');
}

export function isPublicLocale(value: string | null | undefined): value is PublicLocale {
  return value === 'en' || value === 'km';
}

export function getPublicLocaleConfig(locale: PublicLocale) {
  return publicLocales.find((item) => item.code === locale) ?? publicLocales[0];
}

export function translatePublicText(text: string, locale: PublicLocale, translations: Record<string, string>) {
  if (locale === 'en') {
    return text;
  }

  const trimmedText = text.trim();

  if (!trimmedText) {
    return text;
  }

  const translatedText = translations[normalizeTranslationKey(trimmedText)] ?? trimmedText;

  return text.replace(trimmedText, translatedText);
}
