import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildNewsData,
  getPublishedData,
  redirectTo,
  requirePermission,
  revalidateNewsPaths,
} from '../news-api-helpers';

type NewsItemRouteProps = {
  params: Promise<{
    articleId: string;
  }>;
};

export async function POST(request: Request, { params }: NewsItemRouteProps) {
  const { articleId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const existing = await prisma.newsArticle.findUniqueOrThrow({
    where: { id: articleId },
    select: { slug: true, status: true },
  });
  const built = await buildNewsData({
    request,
    formData,
    pathOnError: `/admin/news/${articleId}/edit`,
    currentId: articleId,
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  const wasPublished = existing.status === ContentStatus.PUBLISHED;
  const article = await prisma.newsArticle.update({
    where: { id: articleId },
    data: {
      ...built.data,
      ...getPublishedData({
        intent,
        adminId: permissionResult.admin.id,
        wasPublished,
      }),
    },
  });

  revalidateNewsPaths(existing.slug);
  revalidateNewsPaths(article.slug);
  await recordMediaUsage({
    mediaId: article.featuredImageId,
    entityType: 'NewsArticle',
    entityId: article.id,
    fieldName: 'featuredImageId',
  });

  return redirectTo(request, '/admin/news');
}
