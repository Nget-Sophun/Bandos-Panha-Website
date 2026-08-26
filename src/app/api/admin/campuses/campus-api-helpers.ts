import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { ContentStatus, MediaStatus, Prisma } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';
import { canPublishCampusRecord, parseCampusFormData } from '@/lib/campuses';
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

export async function ensureUniqueSlug(slug: string, currentId?: string) {
  const existing = await prisma.campus.findUnique({
    where: { slug },
    select: { id: true },
  });

  return !existing || existing.id === currentId;
}

export async function ensureUniqueCampusNumber(campusNumber: number | null, currentId?: string) {
  if (!campusNumber) {
    return true;
  }

  const existing = await prisma.campus.findUnique({
    where: { campusNumber },
    select: { id: true },
  });

  return !existing || existing.id === currentId;
}

async function upsertExternalMedia(input: {
  url: string;
  title: string;
  role: string;
}) {
  const media = await prisma.media.upsert({
    where: {
      storageProvider_storageKey: {
        storageProvider: 'external',
        storageKey: input.url,
      },
    },
    update: {
      fileName: `${input.title}.jpg`,
      displayName: input.title,
      mimeType: 'image/jpeg',
      url: input.url,
      sourceUrl: input.url,
      altText: input.title,
      role: input.role,
      status: MediaStatus.DRAFT,
    },
    create: {
      fileName: `${input.title}.jpg`,
      displayName: input.title,
      mimeType: 'image/jpeg',
      storageProvider: 'external',
      storageKey: input.url,
      url: input.url,
      sourceUrl: input.url,
      altText: input.title,
      role: input.role,
      status: MediaStatus.DRAFT,
    },
    select: { id: true },
  });

  return media.id;
}

export async function resolveFeaturedImageId(input: {
  featuredImageId: string | null;
  externalFeaturedImageUrl: string;
  title: string;
}) {
  if (input.externalFeaturedImageUrl) {
    return upsertExternalMedia({
      url: input.externalFeaturedImageUrl,
      title: `${input.title} featured image`,
      role: 'campus_featured_image',
    });
  }

  return input.featuredImageId;
}

export async function resolveGalleryMediaIds(input: {
  galleryMediaIds: string[];
  externalGalleryImageUrls: string[];
  title: string;
}) {
  const externalIds = await Promise.all(
    input.externalGalleryImageUrls.map((url, index) =>
      upsertExternalMedia({
        url,
        title: `${input.title} gallery ${index + 1}`,
        role: 'campus_gallery',
      }),
    ),
  );

  return Array.from(new Set([...input.galleryMediaIds, ...externalIds]));
}

export async function buildCampusData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  currentId?: string;
  admin: CurrentAdminUser;
}) {
  const parsed = parseCampusFormData(input.formData);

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

  if (!(await ensureUniqueCampusNumber(values.campusNumber, input.currentId))) {
    return {
      ok: false as const,
      response: redirectWithError(input.request, input.pathOnError, 'Campus number is already in use.'),
    };
  }

  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (intent === 'publish' && !canPublishCampusRecord(values)) {
    return {
      ok: false as const,
      response: redirectWithError(
        input.request,
        input.pathOnError,
        'Published campuses require name, slug, summary, address, and city.',
      ),
    };
  }

  const [featuredImageId, galleryMediaIds] = await Promise.all([
    resolveFeaturedImageId({ ...values, title: values.name }),
    resolveGalleryMediaIds({ ...values, title: values.name }),
  ]);

  return {
    ok: true as const,
    intent,
    values,
    galleryMediaIds,
    programIds: values.programIds,
    data: {
      name: values.name,
      slug: values.slug,
      campusNumber: values.campusNumber,
      label: values.label || null,
      summary: values.summary,
      description: values.description ? { text: values.description } : Prisma.JsonNull,
      address: values.address,
      city: values.city || null,
      province: values.province || null,
      mapUrl: values.mapUrl || null,
      phone: values.phone || null,
      email: values.email || null,
      hours: values.hours || null,
      featuredImageId,
      quickFacts: {
        badge: values.badge,
        capacity: values.capacity,
        grades: values.grades,
        labs: values.labs,
        resources: values.resources,
        focus: values.focus,
        highlights: values.highlights,
      },
      facilities: {
        items: values.facilities,
      },
      sortOrder: values.sortOrder,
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

export async function syncCampusPrograms(campusId: string, programIds: string[]) {
  await prisma.campusProgram.deleteMany({
    where: { campusId },
  });

  if (programIds.length === 0) {
    return;
  }

  await prisma.campusProgram.createMany({
    data: Array.from(new Set(programIds)).map((programId) => ({
      campusId,
      programId,
    })),
  });
}

export async function syncCampusGallery(campusId: string, mediaIds: string[]) {
  await prisma.campusMedia.deleteMany({
    where: {
      campusId,
      role: 'gallery',
    },
  });

  if (mediaIds.length === 0) {
    return;
  }

  await prisma.campusMedia.createMany({
    data: Array.from(new Set(mediaIds)).map((mediaId, index) => ({
      campusId,
      mediaId,
      role: 'gallery',
      sortOrder: index + 1,
    })),
  });
}

export function revalidateCampusPaths(slug?: string) {
  revalidatePath('/admin/campuses');
  revalidatePath('/campuses');

  if (slug) {
    revalidatePath(`/campuses/${slug}`);
  }
}
