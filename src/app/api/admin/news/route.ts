import { ContentStatus } from '../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildNewsData,
  redirectTo,
  requirePermission,
  revalidateNewsPaths,
} from './news-api-helpers';

export async function POST(request: Request) {
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentCreate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const built = await buildNewsData({
    request,
    formData,
    pathOnError: '/admin/news/new',
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  const article = await prisma.newsArticle.create({
    data: {
      ...built.data,
      status: intent === 'publish' ? ContentStatus.PUBLISHED : ContentStatus.DRAFT,
      publishedAt: intent === 'publish' ? new Date() : null,
      publishedById: intent === 'publish' ? permissionResult.admin.id : null,
      createdById: permissionResult.admin.id,
    },
  });

  revalidateNewsPaths(article.slug);
  await recordMediaUsage({
    mediaId: article.featuredImageId,
    entityType: 'NewsArticle',
    entityId: article.id,
    fieldName: 'featuredImageId',
  });

  return redirectTo(request, '/admin/news');
}
