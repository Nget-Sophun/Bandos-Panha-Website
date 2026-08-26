import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import { buildStaffData, getPublishedData, redirectTo, requirePermission, revalidateAboutPaths } from '../../about-content-helpers';

type StaffRouteProps = { params: Promise<{ staffId: string }> };

export async function POST(request: Request, { params }: StaffRouteProps) {
  const { staffId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const existing = await prisma.staffProfile.findUniqueOrThrow({ where: { id: staffId }, select: { status: true } });
  const built = await buildStaffData({
    request,
    formData,
    pathOnError: `/admin/staff/${staffId}/edit`,
    admin: permissionResult.admin,
    currentId: staffId,
  });

  if (!built.ok) return built.response;

  const profile = await prisma.staffProfile.update({
    where: { id: staffId },
    data: {
      ...built.data,
      ...getPublishedData({ intent, adminId: permissionResult.admin.id, wasPublished: existing.status === ContentStatus.PUBLISHED }),
    },
  });

  await recordMediaUsage({
    mediaId: profile.photoMediaId,
    entityType: 'StaffProfile',
    entityId: profile.id,
    fieldName: 'photoMediaId',
  });
  revalidateAboutPaths('staff');
  return redirectTo(request, '/admin/staff');
}
