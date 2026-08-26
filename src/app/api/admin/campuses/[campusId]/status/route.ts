import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishCampusRecord } from '@/lib/campuses';
import { prisma } from '@/lib/db';
import {
  redirectTo,
  redirectWithError,
  requirePermission,
  revalidateCampusPaths,
} from '../../campus-api-helpers';

type CampusStatusRouteProps = {
  params: Promise<{
    campusId: string;
  }>;
};

export async function POST(request: Request, { params }: CampusStatusRouteProps) {
  const { campusId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission =
    intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const campus = await prisma.campus.findUniqueOrThrow({
    where: { id: campusId },
  });

  if (intent === 'publish') {
    if (!canPublishCampusRecord(campus)) {
      return redirectWithError(
        request,
        '/admin/campuses',
        'Published campuses require name, slug, summary, address, and city.',
      );
    }

    await prisma.campus.update({
      where: { id: campusId },
      data: {
        status: ContentStatus.PUBLISHED,
        publishedAt: campus.publishedAt ?? new Date(),
        publishedById: permissionResult.admin.id,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'unpublish') {
    await prisma.campus.update({
      where: { id: campusId },
      data: {
        status: ContentStatus.DRAFT,
        publishedAt: null,
        publishedById: null,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'archive') {
    await prisma.campus.update({
      where: { id: campusId },
      data: {
        status: ContentStatus.ARCHIVED,
        archivedAt: new Date(),
        updatedById: permissionResult.admin.id,
      },
    });
  }

  revalidateCampusPaths(campus.slug);

  return redirectTo(request, '/admin/campuses');
}
