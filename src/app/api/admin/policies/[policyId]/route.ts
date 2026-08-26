import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import { buildPolicyData, getPublishedData, redirectTo, requirePermission, revalidateAboutPaths } from '../../about-content-helpers';

type PolicyRouteProps = { params: Promise<{ policyId: string }> };

export async function POST(request: Request, { params }: PolicyRouteProps) {
  const { policyId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const existing = await prisma.policy.findUniqueOrThrow({ where: { id: policyId }, select: { status: true } });
  const built = await buildPolicyData({ request, formData, pathOnError: `/admin/policies/${policyId}/edit`, admin: permissionResult.admin, currentId: policyId });
  if (!built.ok) return built.response;

  const policy = await prisma.policy.update({
    where: { id: policyId },
    data: { ...built.data, ...getPublishedData({ intent, adminId: permissionResult.admin.id, wasPublished: existing.status === ContentStatus.PUBLISHED }) },
  });

  await recordMediaUsage({
    mediaId: policy.documentMediaId,
    entityType: 'Policy',
    entityId: policy.id,
    fieldName: 'documentMediaId',
  });
  revalidateAboutPaths('policies');
  return redirectTo(request, '/admin/policies');
}
