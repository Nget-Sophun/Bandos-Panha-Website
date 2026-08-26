import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { ContentStatus, Prisma } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';
import {
  admissionFaqEntityType,
  canPublishAdmissionRecord,
  parseAdmissionFormData,
  type AdmissionDocumentValue,
  type AdmissionFaqValue,
  type AdmissionStepValue,
} from '@/lib/admission';
import { prisma } from '@/lib/db';

export async function requirePermission(permissionKey: (typeof permissionKeys)[keyof typeof permissionKeys]) {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }

  if (!hasPermission(admin, permissionKey)) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    };
  }

  return {
    ok: true as const,
    admin,
  };
}

export function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

export function redirectWithError(request: Request, path: string, message: string) {
  const url = buildAdminRedirectUrl(request, path);
  url.searchParams.set('error', message);
  return NextResponse.redirect(url, 303);
}

export async function buildAdmissionData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  admin: CurrentAdminUser;
}) {
  const parsed = parseAdmissionFormData(input.formData);

  if (!parsed.ok) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, parsed.message),
    };
  }

  const values = parsed.values;
  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (intent === 'publish' && !canPublishAdmissionRecord({ title: values.title, intro: values.intro })) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, 'Published admission content requires a title and intro.'),
    };
  }

  return {
    ok: true as const,
    intent,
    values,
    steps: values.steps,
    requiredDocuments: values.requiredDocuments,
    faqs: values.faqs,
    data: {
      title: values.title,
      intro: values.intro ? { text: values.intro } : Prisma.JsonNull,
      assessmentInfo: values.assessmentInfo ? { text: values.assessmentInfo } : Prisma.JsonNull,
      eligibility: {
        items: values.eligibility,
      },
      campusSelectionCopy: values.campusSelectionCopy ? { text: values.campusSelectionCopy } : Prisma.JsonNull,
      contactInfo: {
        phone: values.contactPhone,
        email: values.contactEmail,
        hours: values.contactHours,
      },
      ctaText: values.ctaText || null,
      ctaUrl: values.ctaUrl || null,
      featuredImageId: values.featuredImageId,
      effectiveDate: values.effectiveDate,
      updatedById: input.admin.id,
    },
  };
}

export function getPublishedData(input: {
  intent: 'draft' | 'publish';
  adminId: string;
  wasPublished?: boolean;
}) {
  if (input.intent !== 'publish') {
    return {};
  }

  return {
    status: ContentStatus.PUBLISHED,
    publishedAt: input.wasPublished ? undefined : new Date(),
    publishedById: input.wasPublished ? undefined : input.adminId,
  };
}

export async function syncAdmissionSteps(admissionPageId: string, steps: AdmissionStepValue[]) {
  await prisma.admissionStep.deleteMany({ where: { admissionPageId } });

  if (!steps.length) {
    return;
  }

  await prisma.admissionStep.createMany({
    data: steps.map((step, index) => ({
      admissionPageId,
      stepNumber: step.stepNumber || index + 1,
      title: step.title,
      description: step.description,
      iconKey: step.iconKey || null,
      sortOrder: index + 1,
    })),
  });
}

export async function syncAdmissionDocuments(admissionPageId: string, documents: AdmissionDocumentValue[]) {
  await prisma.admissionRequiredDocument.deleteMany({ where: { admissionPageId } });

  if (!documents.length) {
    return;
  }

  await prisma.admissionRequiredDocument.createMany({
    data: documents.map((document, index) => ({
      admissionPageId,
      title: document.title,
      description: document.description || null,
      isRequired: document.isRequired,
      sortOrder: index + 1,
    })),
  });
}

export async function syncAdmissionFaqs(input: {
  admissionPageId: string;
  faqs: AdmissionFaqValue[];
  status: ContentStatus;
  adminId: string;
}) {
  await prisma.faq.deleteMany({
    where: {
      entityType: admissionFaqEntityType,
      entityId: input.admissionPageId,
    },
  });

  if (!input.faqs.length) {
    return;
  }

  const publishedAt = input.status === ContentStatus.PUBLISHED ? new Date() : null;

  await prisma.faq.createMany({
    data: input.faqs.map((faq, index) => ({
      entityType: admissionFaqEntityType,
      entityId: input.admissionPageId,
      question: faq.question,
      answer: faq.answer,
      status: input.status,
      publishedAt,
      createdById: input.adminId,
      updatedById: input.adminId,
      publishedById: input.status === ContentStatus.PUBLISHED ? input.adminId : null,
      sortOrder: index + 1,
    })),
  });
}

export async function updateAdmissionFaqStatus(input: {
  admissionPageId: string;
  status: ContentStatus;
  adminId: string;
}) {
  await prisma.faq.updateMany({
    where: {
      entityType: admissionFaqEntityType,
      entityId: input.admissionPageId,
    },
    data: {
      status: input.status,
      publishedAt: input.status === ContentStatus.PUBLISHED ? new Date() : null,
      publishedById: input.status === ContentStatus.PUBLISHED ? input.adminId : null,
      archivedAt: input.status === ContentStatus.ARCHIVED ? new Date() : null,
      updatedById: input.adminId,
    },
  });
}

export function revalidateAdmissionPaths() {
  revalidatePath('/admin/admission');
  revalidatePath('/admission');
}
