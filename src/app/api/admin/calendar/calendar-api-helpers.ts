import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { canPublishCalendarEvent, parseCalendarFormData } from '@/lib/calendar';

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

export async function ensureUniqueSlug(slug: string, currentId?: string) {
  const existing = await prisma.calendarEvent.findUnique({
    where: { slug },
    select: { id: true },
  });

  return !existing || existing.id === currentId;
}

export async function buildCalendarData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  currentId?: string;
  admin: CurrentAdminUser;
}) {
  const parsed = parseCalendarFormData(input.formData);

  if (!parsed.ok) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, parsed.message),
    };
  }

  const values = parsed.values;

  if (!(await ensureUniqueSlug(values.slug, input.currentId))) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, 'Slug is already in use.'),
    };
  }

  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (intent === 'publish' && !canPublishCalendarEvent(values)) {
    return {
      ok: false as const,
      response: redirectWithError(
        input.request,
        input.pathOnError,
        'Published events require title, slug, category, audience, and a valid date range.',
      ),
    };
  }

  return {
    ok: true as const,
    intent,
    values,
    data: {
      title: values.title,
      slug: values.slug,
      description: values.description || null,
      startDate: values.startDate,
      endDate: values.endDate,
      startTime: values.startTime,
      endTime: values.endTime,
      location: values.location || null,
      category: values.category,
      audience: values.audience,
      academicYear: values.academicYear || null,
      isAllDay: values.isAllDay,
      isFeatured: values.isFeatured,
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

export function revalidateCalendarPaths() {
  revalidatePath('/admin/calendar');
  revalidatePath('/school-calendar');
}
