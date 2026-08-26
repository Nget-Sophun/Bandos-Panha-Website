import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishProgramRecord } from '@/lib/programs';
import { prisma } from '@/lib/db';
import {
  redirectTo,
  redirectWithError,
  requirePermission,
  revalidateProgramPaths,
} from '../../program-api-helpers';

type ProgramStatusRouteProps = {
  params: Promise<{
    programId: string;
  }>;
};

export async function POST(request: Request, { params }: ProgramStatusRouteProps) {
  const { programId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission =
    intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const program = await prisma.program.findUniqueOrThrow({
    where: { id: programId },
  });

  if (intent === 'publish') {
    if (!canPublishProgramRecord(program)) {
      return redirectWithError(
        request,
        '/admin/programs',
        'Published programs require name, slug, and summary.',
      );
    }

    await prisma.program.update({
      where: { id: programId },
      data: {
        status: ContentStatus.PUBLISHED,
        publishedAt: program.publishedAt ?? new Date(),
        publishedById: permissionResult.admin.id,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'unpublish') {
    await prisma.program.update({
      where: { id: programId },
      data: {
        status: ContentStatus.DRAFT,
        publishedAt: null,
        publishedById: null,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'archive') {
    await prisma.program.update({
      where: { id: programId },
      data: {
        status: ContentStatus.ARCHIVED,
        archivedAt: new Date(),
        updatedById: permissionResult.admin.id,
      },
    });
  }

  revalidateProgramPaths(program.slug);

  return redirectTo(request, '/admin/programs');
}
