import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishAwardRecord } from '@/lib/about-content';
import { prisma } from '@/lib/db';
import { redirectTo, redirectWithError, requirePermission, revalidateAboutPaths } from '../../../about-content-helpers';

type AwardStatusRouteProps = { params: Promise<{ awardId: string }> };

export async function POST(request: Request, { params }: AwardStatusRouteProps) {
  const { awardId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission = intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const award = await prisma.award.findUniqueOrThrow({ where: { id: awardId } });

  if (intent === 'publish') {
    if (!canPublishAwardRecord(award)) return redirectWithError(request, '/admin/awards', 'Published awards require title and type.');
    await prisma.award.update({ where: { id: awardId }, data: { status: ContentStatus.PUBLISHED, publishedAt: award.publishedAt ?? new Date(), publishedById: permissionResult.admin.id, updatedById: permissionResult.admin.id } });
  }

  if (intent === 'unpublish') {
    await prisma.award.update({ where: { id: awardId }, data: { status: ContentStatus.DRAFT, publishedAt: null, publishedById: null, updatedById: permissionResult.admin.id } });
  }

  if (intent === 'archive') {
    await prisma.award.update({ where: { id: awardId }, data: { status: ContentStatus.ARCHIVED, archivedAt: new Date(), updatedById: permissionResult.admin.id } });
  }

  revalidateAboutPaths('awards');
  return redirectTo(request, '/admin/awards');
}
