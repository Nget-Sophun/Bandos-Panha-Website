import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

import { ContentStatus, MediaStatus, Prisma } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys, type CurrentAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import {
  canPublishNewsRecord,
  parseNewsFormData,
  toNewsBodyJson,
} from '@/lib/news';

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
  const existing = await prisma.newsArticle.findUnique({
    where: { slug },
    select: { id: true },
  });

  return !existing || existing.id === currentId;
}

export async function resolveFeaturedImageId(input: {
  featuredImageId: string | null;
  externalImageUrl: string;
  title: string;
}) {
  if (input.externalImageUrl) {
    const media = await prisma.media.upsert({
      where: {
        storageProvider_storageKey: {
          storageProvider: 'external',
          storageKey: input.externalImageUrl,
        },
      },
      update: {
        fileName: `${input.title}.jpg`,
        displayName: input.title,
        mimeType: 'image/jpeg',
        url: input.externalImageUrl,
        sourceUrl: input.externalImageUrl,
        altText: input.title,
        role: 'news_featured_image',
        status: MediaStatus.DRAFT,
      },
      create: {
        fileName: `${input.title}.jpg`,
        displayName: input.title,
        mimeType: 'image/jpeg',
        storageProvider: 'external',
        storageKey: input.externalImageUrl,
        url: input.externalImageUrl,
        sourceUrl: input.externalImageUrl,
        altText: input.title,
        role: 'news_featured_image',
        status: MediaStatus.DRAFT,
      },
      select: { id: true },
    });

    return media.id;
  }

  return input.featuredImageId;
}

export async function buildNewsData(input: {
  request: Request;
  formData: FormData;
  pathOnError: string;
  currentId?: string;
  admin: CurrentAdminUser;
}) {
  const parsed = parseNewsFormData(input.formData);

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

  const body = toNewsBodyJson(values.body);
  const intent = input.formData.get('intent') === 'publish' ? 'publish' : 'draft';

  if (intent === 'publish' && !canPublishNewsRecord({ ...values, body })) {
    return {
      ok: false as const,
      response: redirectWithError(
        input.request,
        input.pathOnError,
        'Published records require title, slug, summary, and body.',
      ),
    };
  }

  const featuredImageId = await resolveFeaturedImageId(values);

  return {
    ok: true as const,
    intent,
    values,
    data: {
      title: values.title,
      titleKm: values.titleKm || null,
      slug: values.slug,
      summary: values.summary,
      summaryKm: values.summaryKm || null,
      body,
      bodyKm: values.bodyKm ? toNewsBodyJson(values.bodyKm) : Prisma.DbNull,
      category: values.category,
      authorName: values.authorName || null,
      department: values.department || null,
      eventDate: values.eventDate,
      featuredImageId,
      isFeatured: values.isFeatured,
      seoTitle: values.seoTitle || null,
      seoTitleKm: values.seoTitleKm || null,
      seoDescription: values.seoDescription || null,
      seoDescriptionKm: values.seoDescriptionKm || null,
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

export function revalidateNewsPaths(slug?: string) {
  revalidatePath('/admin/news');
  revalidatePath('/news-and-events');
  revalidatePath('/news-and-events');

  if (slug) {
    revalidatePath(`/news-and-events/${slug}`);
  }
}
