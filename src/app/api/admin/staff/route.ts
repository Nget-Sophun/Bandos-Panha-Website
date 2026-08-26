import { ContentStatus } from '../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import { buildStaffData, getPublishedData, redirectTo, requirePermission, revalidateAboutPaths } from '../about-content-helpers';

export async function POST(request: Request) {
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentCreate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const built = await buildStaffData({
    request,
    formData,
    pathOnError: '/admin/staff/new',
    admin: permissionResult.admin,
  });

  if (!built.ok) return built.response;

  const profile = await prisma.staffProfile.create({
    data: {
      ...built.data,
      status: intent === 'publish' ? ContentStatus.PUBLISHED : ContentStatus.DRAFT,
      publishedAt: intent === 'publish' ? new Date() : null,
      publishedById: intent === 'publish' ? permissionResult.admin.id : null,
      createdById: permissionResult.admin.id,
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
