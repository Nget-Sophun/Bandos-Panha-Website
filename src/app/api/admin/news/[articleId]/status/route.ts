import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { canPublishNewsRecord } from '@/lib/news';
import {
  redirectTo,
  redirectWithError,
  requirePermission,
  revalidateNewsPaths,
} from '../../news-api-helpers';

type NewsStatusRouteProps = {
  params: Promise<{
    articleId: string;
  }>;
};

export async function POST(request: Request, { params }: NewsStatusRouteProps) {
  const { articleId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission =
    intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const article = await prisma.newsArticle.findUniqueOrThrow({
    where: { id: articleId },
  });

  if (intent === 'publish') {
    if (!canPublishNewsRecord(article)) {
      return redirectWithError(
        request,
        '/admin/news',
        'Published records require title, slug, summary, and body.',
      );
    }

    await prisma.newsArticle.update({
      where: { id: articleId },
      data: {
        status: ContentStatus.PUBLISHED,
        publishedAt: article.publishedAt ?? new Date(),
        publishedById: permissionResult.admin.id,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'unpublish') {
    await prisma.newsArticle.update({
      where: { id: articleId },
      data: {
        status: ContentStatus.DRAFT,
        publishedAt: null,
        publishedById: null,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'archive') {
    await prisma.newsArticle.update({
      where: { id: articleId },
      data: {
        status: ContentStatus.ARCHIVED,
        archivedAt: new Date(),
        updatedById: permissionResult.admin.id,
      },
    });
  }

  revalidateNewsPaths(article.slug);

  return redirectTo(request, '/admin/news');
}
