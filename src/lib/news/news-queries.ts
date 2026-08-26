import { ContentStatus, MediaStatus } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';

export const publicNewsInclude = {
  featuredImage: true,
} as const;

function approvedMedia<T extends { status: MediaStatus } | null>(media: T) {
  return media?.status === MediaStatus.APPROVED ? media : null;
}

export async function getPublishedNewsArticles() {
  const articles = await prisma.newsArticle.findMany({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicNewsInclude,
    orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
  });

  return articles.map((article) => ({
    ...article,
    featuredImage: approvedMedia(article.featuredImage),
  }));
}

export async function getPublishedNewsArticleBySlug(slug: string) {
  const article = await prisma.newsArticle.findFirst({
    where: {
      slug,
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicNewsInclude,
  });

  return article
    ? {
        ...article,
        featuredImage: approvedMedia(article.featuredImage),
      }
    : null;
}

export async function getRelatedPublishedNewsArticles(currentId: string) {
  const articles = await prisma.newsArticle.findMany({
    where: {
      id: {
        not: currentId,
      },
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicNewsInclude,
    orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
    take: 3,
  });

  return articles.map((article) => ({
    ...article,
    featuredImage: approvedMedia(article.featuredImage),
  }));
}
