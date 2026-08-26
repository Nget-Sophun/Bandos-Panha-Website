import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { recordMediaUsage } from '@/lib/media';
import {
  buildAdmissionData,
  getPublishedData,
  redirectTo,
  requirePermission,
  revalidateAdmissionPaths,
  syncAdmissionDocuments,
  syncAdmissionFaqs,
  syncAdmissionSteps,
} from '../admission-api-helpers';

type AdmissionRouteProps = {
  params: Promise<{
    admissionId: string;
  }>;
};

export async function POST(request: Request, { params }: AdmissionRouteProps) {
  const { admissionId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const existing = await prisma.admissionPage.findUniqueOrThrow({
    where: { id: admissionId },
    select: { status: true },
  });
  const built = await buildAdmissionData({
    request,
    formData,
    pathOnError: '/admin/admission',
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  const admission = await prisma.admissionPage.update({
    where: { id: admissionId },
    data: {
      ...built.data,
      ...getPublishedData({
        intent,
        adminId: permissionResult.admin.id,
        wasPublished: existing.status === ContentStatus.PUBLISHED,
      }),
    },
  });
  const childStatus = admission.status === ContentStatus.PUBLISHED ? ContentStatus.PUBLISHED : ContentStatus.DRAFT;

  await Promise.all([
    syncAdmissionSteps(admission.id, built.steps),
    syncAdmissionDocuments(admission.id, built.requiredDocuments),
    syncAdmissionFaqs({
      admissionPageId: admission.id,
      faqs: built.faqs,
      status: childStatus,
      adminId: permissionResult.admin.id,
    }),
    recordMediaUsage({
      mediaId: admission.featuredImageId,
      entityType: 'AdmissionPage',
      entityId: admission.id,
      fieldName: 'featuredImageId',
    }),
  ]);

  revalidateAdmissionPaths();

  return redirectTo(request, '/admin/admission');
}
