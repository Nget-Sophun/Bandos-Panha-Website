import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Kantumruy_Pro, Noto_Sans_Khmer } from 'next/font/google';
import { SiteShell } from '@/components/SiteShell';
import { getPublishedCampuses } from '@/lib/campuses';
import { getSavedKhmerTranslations } from '@/lib/i18n/public-language-settings';
import { fallbackPublicSiteSettings, getPublicSiteSettings } from '@/lib/settings';
import './globals.css';

const socialImageAlt = 'Bandos Panha International School crest with editorial green and gold social preview';

function resolveSiteUrl() {
  const configuredUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  )
    .trim()
    .replace(/\/+$/, '');

  return new URL(configuredUrl.startsWith('http') ? configuredUrl : `https://${configuredUrl}`);
}

const notoSansKhmer = Noto_Sans_Khmer({
  subsets: ['khmer', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-noto-sans-khmer',
  display: 'swap',
});

const kantumruyPro = Kantumruy_Pro({
  subsets: ['khmer', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-kantumruy-pro',
  display: 'swap',
});

const metadataBase = resolveSiteUrl();

export const dynamic = 'force-dynamic';

export const viewport: Viewport = {
  themeColor: '#00502e',
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings().catch(fallbackPublicSiteSettings);
  const socialImage = settings.seoCoverImage
    ? {
        url: settings.seoCoverImage.url,
        width: settings.seoCoverImage.width ?? 1200,
        height: settings.seoCoverImage.height ?? 630,
        alt: settings.seoCoverImage.alt,
      }
    : {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: socialImageAlt,
      };

  return {
    metadataBase,
    applicationName: settings.displayName,
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.displayName}`,
    },
    description: settings.seoDescription,
    creator: settings.displayName,
    publisher: settings.displayName,
    keywords: [
      settings.displayName,
      'school in Cambodia',
      'international school',
      'admissions',
      'campuses',
      'multilingual education',
    ],
    category: 'education',
    icons: {
      icon: [{ url: '/logo-bandospanha.svg', type: 'image/svg+xml' }],
      shortcut: ['/logo-bandospanha.svg'],
    },
    openGraph: {
      type: 'website',
      siteName: settings.displayName,
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: [settings.seoCoverImage ? socialImage : { ...socialImage, url: '/twitter-image' }],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const [settings, campuses, khmerTranslations] = await Promise.all([
    getPublicSiteSettings().catch(fallbackPublicSiteSettings),
    getPublishedCampuses().catch(() => []),
    getSavedKhmerTranslations().catch(() => ({})),
  ]);

  return (
    <html className={`${notoSansKhmer.variable} ${kantumruyPro.variable}`} lang="en">
      <body className={`${notoSansKhmer.variable} ${kantumruyPro.variable} min-h-screen bg-surface text-on-surface font-body`}>
        <SiteShell settings={settings} campuses={campuses} khmerTranslations={khmerTranslations}>{children}</SiteShell>
      </body>
    </html>
  );
}
