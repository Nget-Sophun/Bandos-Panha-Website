import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildCampusData,
  getPublishedData,
  redirectTo,
  requirePermission,
  revalidateCampusPaths,
  syncCampusGallery,
  syncCampusPrograms,
} from '../campus-api-helpers';

type CampusRouteProps = {
  params: Promise<{
    campusId: string;
  }>;
};

export async function POST(request: Request, { params }: CampusRouteProps) {
  const { campusId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const existing = await prisma.campus.findUniqueOrThrow({
    where: { id: campusId },
    select: { slug: true, status: true },
  });
  const built = await buildCampusData({
    request,
    formData,
    pathOnError: `/admin/campuses/${campusId}/edit`,
    currentId: campusId,
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  const campus = await prisma.campus.update({
    where: { id: campusId },
    data: {
      ...built.data,
      ...getPublishedData({
        intent,
        adminId: permissionResult.admin.id,
        wasPublished: existing.status === ContentStatus.PUBLISHED,
      }),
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

  revalidateCampusPaths(existing.slug);
  revalidateCampusPaths(campus.slug);

  return redirectTo(request, '/admin/campuses');
}
