import { ContentStatus } from '../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildCampusData,
  redirectTo,
  requirePermission,
  revalidateCampusPaths,
  syncCampusGallery,
  syncCampusPrograms,
} from './campus-api-helpers';

export async function POST(request: Request) {
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentCreate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const built = await buildCampusData({
    request,
    formData,
    pathOnError: '/admin/campuses/new',
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  const campus = await prisma.campus.create({
    data: {
      ...built.data,
      status: intent === 'publish' ? ContentStatus.PUBLISHED : ContentStatus.DRAFT,
      publishedAt: intent === 'publish' ? new Date() : null,
      publishedById: intent === 'publish' ? permissionResult.admin.id : null,
      createdById: permissionResult.admin.id,
    },
  });

  await Promise.all([
    syncCampusPrograms(campus.id, built.programIds),
    syncCampusGallery(campus.id, built.galleryMediaIds),
    recordMediaUsage({
      mediaId: campus.featuredImageId,
      entityType: 'Campus',
      entityId: campus.id,
      fieldName: 'featuredImageId',
    }),
  ]);

  revalidateCampusPaths(campus.slug);

  return redirectTo(request, '/admin/campuses');
}
