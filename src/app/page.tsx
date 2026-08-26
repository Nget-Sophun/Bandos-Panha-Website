import type { Metadata } from 'next';
import { Home } from '@/site-pages/Home';
import { getPublishedCampuses } from '@/lib/campuses';
import { getHomePageContent } from '@/lib/home-content';
import { getPublishedNewsArticles } from '@/lib/news';
import { getPublishedManagedPrograms } from '@/lib/programs';
import { fallbackPublicSiteSettings, getPublicSiteSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

const fallbackSocialImageAlt = 'Bandos Panha International School social preview';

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
        alt: fallbackSocialImageAlt,
      };

  return {
    title: {
      absolute: settings.seoTitle,
    },
    description: settings.seoDescription,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      url: '/',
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

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

export default async function Page() {
  const [homeContent, programs, campuses, newsArticles] = await Promise.all([
    getHomePageContent(),
    getPublishedManagedPrograms().catch(() => []),
    getPublishedCampuses().catch(() => []),
    getPublishedNewsArticles().catch(() => []),
  ]);

  return (
    <Home
      content={homeContent}
      programs={programs.map((program) => ({
        slug: program.slug,
        title: program.name,
        desc: program.summary,
        image: program.image,
        href: `/programs/${program.slug}`,
      }))}
      campuses={campuses.slice(0, 5).map((campus) => ({
        id: campus.id,
        slug: campus.slug,
        name: campus.name,
        location: campus.location,
        description: campus.summary,
        image: campus.image,
        imageAlt: campus.imageAlt,
      }))}
      news={newsArticles.slice(0, 3).map((article) => ({
        slug: article.slug,
        title: article.title,
        titleKm: article.titleKm,
        excerpt: article.summary,
        excerptKm: article.summaryKm,
        date: dateFormatter.format(article.publishedAt ?? article.createdAt),
        image: article.featuredImage?.url ?? null,
        imageAlt: article.featuredImage?.altText ?? article.featuredImage?.displayName ?? article.title,
      }))}
    />
  );
}
