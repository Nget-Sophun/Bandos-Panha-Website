import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishAdmissionRecord } from '@/lib/admission';
import { prisma } from '@/lib/db';
import {
  redirectTo,
  redirectWithError,
  requirePermission,
  revalidateAdmissionPaths,
  updateAdmissionFaqStatus,
} from '../../admission-api-helpers';

type AdmissionStatusRouteProps = {
  params: Promise<{
    admissionId: string;
  }>;
};

export async function POST(request: Request, { params }: AdmissionStatusRouteProps) {
  const { admissionId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission = intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const admission = await prisma.admissionPage.findUniqueOrThrow({
    where: { id: admissionId },
    include: {
      steps: true,
      requiredDocuments: true,
    },
  });

  if (intent === 'publish') {
    if (!canPublishAdmissionRecord(admission)) {
      return redirectWithError(request, '/admin/admission', 'Published admission content requires a title and intro.');
    }

    await prisma.admissionPage.update({
      where: { id: admissionId },
      data: {
        status: ContentStatus.PUBLISHED,
        publishedAt: admission.publishedAt ?? new Date(),
        publishedById: permissionResult.admin.id,
        updatedById: permissionResult.admin.id,
      },
    });
    await updateAdmissionFaqStatus({
      admissionPageId: admissionId,
      status: ContentStatus.PUBLISHED,
      adminId: permissionResult.admin.id,
    });
  }

  if (intent === 'unpublish') {
    await prisma.admissionPage.update({
      where: { id: admissionId },
      data: {
        status: ContentStatus.DRAFT,
        publishedAt: null,
        publishedById: null,
        updatedById: permissionResult.admin.id,
      },
    });
    await updateAdmissionFaqStatus({
      admissionPageId: admissionId,
      status: ContentStatus.DRAFT,
      adminId: permissionResult.admin.id,
    });
  }

  if (intent === 'archive') {
    await prisma.admissionPage.update({
      where: { id: admissionId },
      data: {
        status: ContentStatus.ARCHIVED,
        archivedAt: new Date(),
        updatedById: permissionResult.admin.id,
      },
    });
    await updateAdmissionFaqStatus({
      admissionPageId: admissionId,
      status: ContentStatus.ARCHIVED,
      adminId: permissionResult.admin.id,
    });
  }

  revalidateAdmissionPaths();

  return redirectTo(request, '/admin/admission');
}
