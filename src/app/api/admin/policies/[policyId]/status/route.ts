import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishPolicyRecord } from '@/lib/about-content';
import { prisma } from '@/lib/db';
import { redirectTo, redirectWithError, requirePermission, revalidateAboutPaths } from '../../../about-content-helpers';

type PolicyStatusRouteProps = { params: Promise<{ policyId: string }> };

export async function POST(request: Request, { params }: PolicyStatusRouteProps) {
  const { policyId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission = intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const policy = await prisma.policy.findUniqueOrThrow({ where: { id: policyId } });

  if (intent === 'publish') {
    if (!canPublishPolicyRecord(policy)) return redirectWithError(request, '/admin/policies', 'Published policies require title, slug, and summary or body.');
    await prisma.policy.update({ where: { id: policyId }, data: { status: ContentStatus.PUBLISHED, publishedAt: policy.publishedAt ?? new Date(), publishedById: permissionResult.admin.id, updatedById: permissionResult.admin.id } });
  }

  if (intent === 'unpublish') {
    await prisma.policy.update({ where: { id: policyId }, data: { status: ContentStatus.DRAFT, publishedAt: null, publishedById: null, updatedById: permissionResult.admin.id } });
  }

  if (intent === 'archive') {
    await prisma.policy.update({ where: { id: policyId }, data: { status: ContentStatus.ARCHIVED, archivedAt: new Date(), updatedById: permissionResult.admin.id } });
  }

  revalidateAboutPaths('policies');
  return redirectTo(request, '/admin/policies');
}
