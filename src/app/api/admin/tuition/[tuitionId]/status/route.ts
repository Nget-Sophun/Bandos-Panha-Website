import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishTuitionRecord } from '@/lib/tuition';
import { prisma } from '@/lib/db';
import {
  redirectTo,
  redirectWithError,
  requirePermission,
  revalidateTuitionPaths,
} from '../../tuition-api-helpers';

type TuitionStatusRouteProps = {
  params: Promise<{
    tuitionId: string;
  }>;
};

export async function POST(request: Request, { params }: TuitionStatusRouteProps) {
  const { tuitionId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission = intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const tuition = await prisma.tuitionVersion.findUniqueOrThrow({
    where: { id: tuitionId },
  });

  if (intent === 'publish') {
    if (!canPublishTuitionRecord(tuition)) {
      return redirectWithError(request, '/admin/tuition', 'Published tuition content requires academic year, title, intro, and effective date.');
    }

    await prisma.tuitionVersion.update({
      where: { id: tuitionId },
      data: {
        status: ContentStatus.PUBLISHED,
        publishedAt: tuition.publishedAt ?? new Date(),
        publishedById: permissionResult.admin.id,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'unpublish') {
    await prisma.tuitionVersion.update({
      where: { id: tuitionId },
      data: {
        status: ContentStatus.DRAFT,
        publishedAt: null,
        publishedById: null,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'archive') {
    await prisma.tuitionVersion.update({
      where: { id: tuitionId },
      data: {
        status: ContentStatus.ARCHIVED,
        archivedAt: new Date(),
        updatedById: permissionResult.admin.id,
      },
    });
  }

  revalidateTuitionPaths();

  return redirectTo(request, '/admin/tuition');
}
