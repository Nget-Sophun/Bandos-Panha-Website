import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildTuitionData,
  getPublishedData,
  redirectTo,
  requirePermission,
  revalidateTuitionPaths,
  syncTuitionFeeRows,
  syncTuitionIncidentalFees,
} from '../tuition-api-helpers';

type TuitionRouteProps = {
  params: Promise<{
    tuitionId: string;
  }>;
};

export async function POST(request: Request, { params }: TuitionRouteProps) {
  const { tuitionId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const existing = await prisma.tuitionVersion.findUniqueOrThrow({
    where: { id: tuitionId },
    select: { status: true },
  });
  const built = await buildTuitionData({
    request,
    formData,
    pathOnError: '/admin/tuition',
    currentId: tuitionId,
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  const tuition = await prisma.tuitionVersion.update({
    where: { id: tuitionId },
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
    syncTuitionFeeRows(tuition.id, built.feeRows),
    syncTuitionIncidentalFees(tuition.id, built.incidentalFees),
    recordMediaUsage({
      mediaId: tuition.featuredImageId,
      entityType: 'TuitionVersion',
      entityId: tuition.id,
      fieldName: 'featuredImageId',
    }),
    recordMediaUsage({
      mediaId: tuition.downloadMediaId,
      entityType: 'TuitionVersion',
      entityId: tuition.id,
      fieldName: 'downloadMediaId',
    }),
  ]);

  revalidateTuitionPaths();

  return redirectTo(request, '/admin/tuition');
}
