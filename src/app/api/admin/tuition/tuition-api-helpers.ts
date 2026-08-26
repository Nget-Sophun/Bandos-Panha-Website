import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { ContentStatus, Prisma } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';
import {
  canPublishTuitionRecord,
  parseTuitionFormData,
  type TuitionFeeRowValue,
  type TuitionIncidentalFeeValue,
} from '@/lib/tuition';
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

async function ensureUniqueTuitionVersion(input: {
  academicYear: string;
  effectiveDate: Date;
  currentId: string;
}) {
  const existing = await prisma.tuitionVersion.findUnique({
    where: {
      academicYear_effectiveDate: {
        academicYear: input.academicYear,
        effectiveDate: input.effectiveDate,
      },
    },
    select: { id: true },
  });

  return !existing || existing.id === input.currentId;
}

export async function buildTuitionData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  currentId: string;
  admin: CurrentAdminUser;
}) {
  const parsed = parseTuitionFormData(input.formData);

  if (!parsed.ok) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, parsed.message),
    };
  }

  const values = parsed.values;

  if (!(await ensureUniqueTuitionVersion({
    academicYear: values.academicYear,
    effectiveDate: values.effectiveDate,
    currentId: input.currentId,
  }))) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, 'A tuition version already exists for that academic year and effective date.'),
    };
  }

  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (intent === 'publish' && !canPublishTuitionRecord(values)) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, 'Published tuition content requires academic year, title, intro, and effective date.'),
    };
  }

  return {
    ok: true as const,
    intent,
    values,
    feeRows: values.feeRows,
    incidentalFees: values.incidentalFees,
    data: {
      academicYear: values.academicYear,
      title: values.title,
      intro: values.intro ? { text: values.intro } : Prisma.JsonNull,
      paymentTerms: {
        items: values.paymentTerms,
      },
      discountNotes: {
        items: values.discountNotes,
      },
      policyNotes: {
        items: values.policyNotes,
      },
      estimatorRules: {
        overview: {
          label: values.experience.overviewLabel,
          title: values.experience.overviewTitle,
          body: values.experience.overviewBody,
        },
        estimator: {
          note: values.experience.estimatorNote,
        },
        faqs: values.experience.faqs,
      },
      contactInfo: {
        phone: values.contactPhone,
        email: values.contactEmail,
        hours: values.contactHours,
      },
      effectiveDate: values.effectiveDate,
      featuredImageId: values.featuredImageId,
      downloadMediaId: values.downloadMediaId,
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

export async function syncTuitionFeeRows(tuitionVersionId: string, feeRows: TuitionFeeRowValue[]) {
  await prisma.tuitionFeeRow.deleteMany({ where: { tuitionVersionId } });

  if (!feeRows.length) {
    return;
  }

  await prisma.tuitionFeeRow.createMany({
    data: feeRows.map((row, index) => ({
      tuitionVersionId,
      levelName: row.levelName,
      amount: row.amount,
      amountMin: row.amountMin,
      amountMax: row.amountMax,
      currency: row.currency,
      billingPeriod: row.billingPeriod,
      isPopular: row.isPopular,
      notes: row.notes || null,
      sortOrder: index + 1,
    })),
  });
}

export async function syncTuitionIncidentalFees(tuitionVersionId: string, incidentalFees: TuitionIncidentalFeeValue[]) {
  await prisma.tuitionIncidentalFee.deleteMany({ where: { tuitionVersionId } });

  if (!incidentalFees.length) {
    return;
  }

  await prisma.tuitionIncidentalFee.createMany({
    data: incidentalFees.map((fee, index) => ({
      tuitionVersionId,
      title: fee.title,
      description: fee.description || null,
      amount: fee.amount,
      currency: fee.currency || null,
      frequency: fee.frequency || null,
      isRequired: fee.isRequired,
      iconKey: fee.iconKey || null,
      sortOrder: index + 1,
    })),
  });
}

export function revalidateTuitionPaths() {
  revalidatePath('/admin/tuition');
  revalidatePath('/tuition-fee');
}
