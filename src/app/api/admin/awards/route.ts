import { ContentStatus } from '../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import { buildAwardData, redirectTo, requirePermission, revalidateAboutPaths } from '../about-content-helpers';

export async function POST(request: Request) {
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentCreate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) return permissionResult.response;

  const built = await buildAwardData({ request, formData, pathOnError: '/admin/awards/new', admin: permissionResult.admin });
  if (!built.ok) return built.response;

  const award = await prisma.award.create({
    data: {
      ...built.data,
      status: intent === 'publish' ? ContentStatus.PUBLISHED : ContentStatus.DRAFT,
      publishedAt: intent === 'publish' ? new Date() : null,
      publishedById: intent === 'publish' ? permissionResult.admin.id : null,
      createdById: permissionResult.admin.id,
    },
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
