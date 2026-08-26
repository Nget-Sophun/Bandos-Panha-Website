import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import { buildAwardData, getPublishedData, redirectTo, requirePermission, revalidateAboutPaths } from '../../about-content-helpers';

type AwardRouteProps = { params: Promise<{ awardId: string }> };

export async function POST(request: Request, { params }: AwardRouteProps) {
  const { awardId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const existing = await prisma.award.findUniqueOrThrow({ where: { id: awardId }, select: { status: true } });
  const built = await buildAwardData({ request, formData, pathOnError: `/admin/awards/${awardId}/edit`, admin: permissionResult.admin, currentId: awardId });
  if (!built.ok) return built.response;

  const award = await prisma.award.update({
    where: { id: awardId },
    data: { ...built.data, ...getPublishedData({ intent, adminId: permissionResult.admin.id, wasPublished: existing.status === ContentStatus.PUBLISHED }) },
  });

  await Promise.all([
    recordMediaUsage({
      mediaId: award.mediaId,
      entityType: 'Award',
      entityId: award.id,
      fieldName: 'mediaId',
    }),
    recordMediaUsage({
      mediaId: award.documentMediaId,
      entityType: 'Award',
      entityId: award.id,
      fieldName: 'documentMediaId',
    }),
  ]);
  revalidateAboutPaths('awards');
  return redirectTo(request, '/admin/awards');
}
