import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { ContentStatus } from '../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';
import {
  canPublishAwardRecord,
  canPublishPolicyRecord,
  canPublishStaffRecord,
  parseAwardFormData,
  parsePolicyFormData,
  parseStaffFormData,
  toTextJson,
} from '@/lib/about-content';
import { prisma } from '@/lib/db';

type EntityName = 'staff' | 'awards' | 'policies';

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

export function revalidateAboutPaths(entity: EntityName) {
  revalidatePath(`/admin/${entity}`);

  if (entity === 'staff') {
    revalidatePath('/about/government-and-staff');
  }

  if (entity === 'awards') {
    revalidatePath('/about/award-and-certification');
  }

  if (entity === 'policies') {
    revalidatePath('/about/policies-and-terms');
  }
}

async function ensureUniqueStaffSlug(slug: string | null, currentId?: string) {
  if (!slug) {
    return true;
  }

  const existing = await prisma.staffProfile.findUnique({ where: { slug }, select: { id: true } });
  return !existing || existing.id === currentId;
}

async function ensureUniqueAwardSlug(slug: string | null, currentId?: string) {
  if (!slug) {
    return true;
  }

  const existing = await prisma.award.findUnique({ where: { slug }, select: { id: true } });
  return !existing || existing.id === currentId;
}

async function ensureUniquePolicySlug(slug: string, currentId?: string) {
  const existing = await prisma.policy.findUnique({ where: { slug }, select: { id: true } });
  return !existing || existing.id === currentId;
}

export async function buildStaffData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  admin: CurrentAdminUser;
  currentId?: string;
}) {
  const parsed = parseStaffFormData(input.formData);

  if (!parsed.ok) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, parsed.message) };
  }

  const values = parsed.values;
  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (!(await ensureUniqueStaffSlug(values.slug, input.currentId))) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, 'Slug is already in use.') };
  }

  if (intent === 'publish' && !canPublishStaffRecord(values)) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, 'Published staff profiles require name and title.') };
  }

  return {
    ok: true as const,
    intent,
    values,
    data: {
      name: values.name,
      slug: values.slug,
      title: values.title,
      department: values.department || null,
      staffGroup: values.staffGroup,
      bio: toTextJson(values.bio),
      quote: values.quote || null,
      office: values.office || null,
      email: values.email || null,
      phone: values.phone || null,
      photoMediaId: values.photoMediaId,
      campusId: values.campusId,
      programId: values.programId,
      showContact: values.showContact,
      sortOrder: values.sortOrder,
      updatedById: input.admin.id,
    },
  };
}

export async function buildAwardData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  admin: CurrentAdminUser;
  currentId?: string;
}) {
  const parsed = parseAwardFormData(input.formData);

  if (!parsed.ok) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, parsed.message) };
  }

  const values = parsed.values;
  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (!(await ensureUniqueAwardSlug(values.slug, input.currentId))) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, 'Slug is already in use.') };
  }

  if (intent === 'publish' && !canPublishAwardRecord(values)) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, 'Published awards require title and type.') };
  }

  return {
    ok: true as const,
    intent,
    values,
    data: {
      title: values.title,
      slug: values.slug,
      issuer: values.issuer || null,
      awardType: values.awardType,
      awardDate: values.awardDate,
      year: values.year,
      description: toTextJson(values.description),
      mediaId: values.mediaId,
      documentMediaId: values.documentMediaId,
      sortOrder: values.sortOrder,
      updatedById: input.admin.id,
    },
  };
}

export async function buildPolicyData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  admin: CurrentAdminUser;
  currentId?: string;
}) {
  const parsed = parsePolicyFormData(input.formData);

  if (!parsed.ok) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, parsed.message) };
  }

  const values = parsed.values;
  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (!(await ensureUniquePolicySlug(values.slug, input.currentId))) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, 'Slug is already in use.') };
  }

  if (intent === 'publish' && !canPublishPolicyRecord(values)) {
    return { ok: false as const, response: redirectWithError(input.request, input.pathOnError, 'Published policies require title, slug, and summary or body.') };
  }

  return {
    ok: true as const,
    intent,
    values,
    data: {
      title: values.title,
      slug: values.slug,
      policyType: values.policyType,
      summary: values.summary || null,
      body: toTextJson(values.body),
      effectiveDate: values.effectiveDate,
      versionLabel: values.versionLabel || null,
      documentMediaId: values.documentMediaId,
      contactEmail: values.contactEmail || null,
      contactPhone: values.contactPhone || null,
      sortOrder: values.sortOrder,
      updatedById: input.admin.id,
    },
  };
}
