import type { MetadataRoute } from 'next';

import { ContentStatus } from '../../generated/prisma/client';
import { prisma } from '@/lib/db';
import { managedProgramSlugs } from '@/lib/programs';

export const dynamic = 'force-dynamic';

function siteUrl() {
  const configuredUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  )
    .trim()
    .replace(/\/+$/, '');

  return configuredUrl.startsWith('http') ? configuredUrl : `https://${configuredUrl}`;
}

function sitemapEntry(origin: string, route: string, lastModified: Date): MetadataRoute.Sitemap[number] {
  return {
    url: `${origin}${route}`,
    lastModified,
  };
}

const intentionallyStaticRoutes = [
  '/',
  '/about/bandos-panha',
  '/about/government-and-staff',
  '/about/award-and-certification',
  '/about/policies-and-terms',
  '/news-and-events',
  '/school-calendar',
  '/campuses',
  '/contact',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteUrl();
  const lastModified = new Date();
  const [programs, admission, tuition, campuses, news] = await Promise.all([
    prisma.program.findMany({
      where: {
        slug: { in: [...managedProgramSlugs] },
        status: ContentStatus.PUBLISHED,
        publishedAt: { not: null },
      },
      select: { slug: true, updatedAt: true },
    }),
    prisma.admissionPage.findFirst({
      where: {
        slug: 'admission',
        status: ContentStatus.PUBLISHED,
        publishedAt: { not: null },
      },
      select: { updatedAt: true },
    }),
    prisma.tuitionVersion.findFirst({
      where: {
        status: ContentStatus.PUBLISHED,
        publishedAt: { not: null },
        effectiveDate: { lte: new Date() },
      },
      orderBy: [{ effectiveDate: 'desc' }, { publishedAt: 'desc' }],
      select: { updatedAt: true },
    }),
    prisma.campus.findMany({
      where: {
        status: ContentStatus.PUBLISHED,
        publishedAt: { not: null },
      },
      select: { slug: true, updatedAt: true },
    }),
    prisma.newsArticle.findMany({
      where: {
        status: ContentStatus.PUBLISHED,
        publishedAt: { not: null },
      },
      select: { slug: true, updatedAt: true },
    }),
  ]);

  return [
    ...intentionallyStaticRoutes.map((route) => sitemapEntry(origin, route, lastModified)),
    ...programs.map((program) => sitemapEntry(origin, `/programs/${program.slug}`, program.updatedAt)),
    ...(admission ? [sitemapEntry(origin, '/admission', admission.updatedAt)] : []),
    ...(tuition ? [sitemapEntry(origin, '/tuition-fee', tuition.updatedAt)] : []),
    ...campuses.map((campus) => sitemapEntry(origin, `/campuses/${campus.slug}`, campus.updatedAt)),
    ...news.map((article) => sitemapEntry(origin, `/news-and-events/${article.slug}`, article.updatedAt)),
  ];
}
