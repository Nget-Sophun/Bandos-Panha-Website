import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildProgramData,
  getPublishedData,
  redirectTo,
  requirePermission,
  revalidateProgramPaths,
  syncProgramCampuses,
  syncProgramPageSections,
} from '../program-api-helpers';

type ProgramRouteProps = {
  params: Promise<{
    programId: string;
  }>;
};

export async function POST(request: Request, { params }: ProgramRouteProps) {
  const { programId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const existing = await prisma.program.findUniqueOrThrow({
    where: { id: programId },
    select: { slug: true, status: true },
  });
  const built = await buildProgramData({
    request,
    formData,
    pathOnError: `/admin/programs/${programId}/edit`,
    currentId: programId,
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  const program = await prisma.program.update({
    where: { id: programId },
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
    syncProgramCampuses(program.id, built.campusIds),
    syncProgramPageSections({
      programId: program.id,
      levels: built.levels,
      learningAreas: built.learningAreas,
      milestones: built.milestones,
      galleryImages: built.galleryImages,
      overviewImageUrl: built.overviewImageUrl,
      overviewImageId: built.overviewImageId,
    }),
    recordMediaUsage({
      mediaId: program.featuredImageId,
      entityType: 'Program',
      entityId: program.id,
      fieldName: 'featuredImageId',
    }),
    recordMediaUsage({
      mediaId: program.brochureMediaId,
      entityType: 'Program',
      entityId: program.id,
      fieldName: 'brochureMediaId',
    }),
  ]);

  revalidateProgramPaths(existing.slug);
  revalidateProgramPaths(program.slug);

  return redirectTo(request, '/admin/programs');
}
