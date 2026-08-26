import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishStaffRecord } from '@/lib/about-content';
import { prisma } from '@/lib/db';
import { redirectTo, redirectWithError, requirePermission, revalidateAboutPaths } from '../../../about-content-helpers';

type StaffStatusRouteProps = { params: Promise<{ staffId: string }> };

export async function POST(request: Request, { params }: StaffStatusRouteProps) {
  const { staffId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission = intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const profile = await prisma.staffProfile.findUniqueOrThrow({ where: { id: staffId } });

  if (intent === 'publish') {
    if (!canPublishStaffRecord(profile)) return redirectWithError(request, '/admin/staff', 'Published staff profiles require name and title.');
    await prisma.staffProfile.update({
      where: { id: staffId },
      data: { status: ContentStatus.PUBLISHED, publishedAt: profile.publishedAt ?? new Date(), publishedById: permissionResult.admin.id, updatedById: permissionResult.admin.id },
    });
  }

  if (intent === 'unpublish') {
    await prisma.staffProfile.update({
      where: { id: staffId },
      data: { status: ContentStatus.DRAFT, publishedAt: null, publishedById: null, updatedById: permissionResult.admin.id },
    });
  }

  if (intent === 'archive') {
    await prisma.staffProfile.update({
      where: { id: staffId },
      data: { status: ContentStatus.ARCHIVED, archivedAt: new Date(), updatedById: permissionResult.admin.id },
    });
  }

  revalidateAboutPaths('staff');
  return redirectTo(request, '/admin/staff');
}
