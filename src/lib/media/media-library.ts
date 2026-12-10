import { MediaStatus, Prisma, type MediaTag } from '../../../generated/prisma/client';

import { prisma } from '@/lib/db';

export type MediaKind = 'image' | 'document' | 'all';
export type MediaSort = 'newest' | 'oldest' | 'name' | 'size' | 'updated';

export type MediaListInput = {
  q?: string;
  kind?: MediaKind;
  status?: MediaStatus | 'any';
  folderId?: string;
  tag?: string;
  uploadedBy?: string;
  dateFrom?: string;
  dateTo?: string;
  sort?: MediaSort;
  page?: number;
  limit?: number;
};

export function slugifyMediaLabel(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function cleanText(value?: string | null) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function boundedNumber(value: number | undefined, fallback: number, min: number, max: number) {
  if (!value || Number.isNaN(value)) {
    return fallback;
  }

  return Math.min(max, Math.max(min, Math.floor(value)));
}

export function parseMediaListParams(searchParams: URLSearchParams): MediaListInput {
  const status = searchParams.get('status');
  const kind = searchParams.get('kind');
  const sort = searchParams.get('sort');

  return {
    q: cleanText(searchParams.get('q')),
    kind: kind === 'image' || kind === 'document' || kind === 'all' ? kind : 'all',
    status: status && (status === 'any' || Object.values(MediaStatus).includes(status as MediaStatus)) ? (status as MediaStatus | 'any') : 'any',
    folderId: cleanText(searchParams.get('folderId')),
    tag: cleanText(searchParams.get('tag')),
    uploadedBy: cleanText(searchParams.get('uploadedBy')),
    dateFrom: cleanText(searchParams.get('dateFrom')),
    dateTo: cleanText(searchParams.get('dateTo')),
    sort: sort === 'oldest' || sort === 'name' || sort === 'size' || sort === 'updated' ? sort : 'newest',
    page: boundedNumber(Number(searchParams.get('page')), 1, 1, 10_000),
    limit: boundedNumber(Number(searchParams.get('limit')), 24, 1, 120),
  };
}

function buildMediaWhere(input: MediaListInput): Prisma.MediaWhereInput {
  const where: Prisma.MediaWhereInput = {};

  if (input.q) {
    where.OR = [
      { fileName: { contains: input.q, mode: 'insensitive' } },
      { displayName: { contains: input.q, mode: 'insensitive' } },
      { altText: { contains: input.q, mode: 'insensitive' } },
      { caption: { contains: input.q, mode: 'insensitive' } },
      { credit: { contains: input.q, mode: 'insensitive' } },
      { folder: { is: { name: { contains: input.q, mode: 'insensitive' } } } },
      { tags: { some: { tag: { name: { contains: input.q, mode: 'insensitive' } } } } },
    ];
  }

  if (input.kind === 'image') {
    where.mimeType = { startsWith: 'image/' };
  } else if (input.kind === 'document') {
    where.mimeType = 'application/pdf';
  }

  if (input.status && input.status !== 'any') {
    where.status = input.status;
  }

  if (input.folderId) {
    where.folderId = input.folderId;
  }

  if (input.tag) {
    where.tags = {
      some: {
        tag: {
          OR: [{ id: input.tag }, { slug: input.tag }, { name: { equals: input.tag, mode: 'insensitive' } }],
        },
      },
    };
  }

  if (input.uploadedBy) {
    where.uploadedById = input.uploadedBy;
  }

  if (input.dateFrom || input.dateTo) {
    where.createdAt = {
      gte: input.dateFrom ? new Date(input.dateFrom) : undefined,
      lte: input.dateTo ? new Date(`${input.dateTo}T23:59:59.999Z`) : undefined,
    };
  }

  return where;
}

function orderForSort(sort: MediaSort | undefined): Prisma.MediaOrderByWithRelationInput[] {
  switch (sort) {
    case 'oldest':
      return [{ createdAt: 'asc' }];
    case 'name':
      return [{ displayName: 'asc' }, { fileName: 'asc' }];
    case 'size':
      return [{ sizeBytes: 'desc' }, { createdAt: 'desc' }];
    case 'updated':
      return [{ updatedAt: 'desc' }];
    default:
      return [{ createdAt: 'desc' }];
  }
}

export async function listMedia(input: MediaListInput) {
  const page = boundedNumber(input.page, 1, 1, 10_000);
  const limit = boundedNumber(input.limit, 24, 1, 120);
  const where = buildMediaWhere(input);

  const [items, total] = await Promise.all([
    prisma.media.findMany({
      where,
      orderBy: orderForSort(input.sort),
      skip: (page - 1) * limit,
      take: limit,
      include: {
        folder: true,
        tags: { include: { tag: true }, orderBy: { tag: { name: 'asc' } } },
        usages: { orderBy: { createdAt: 'desc' } },
        uploadedBy: { select: { id: true, name: true, email: true } },
      },
    }),
    prisma.media.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    limit,
    pageCount: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function listMediaFolders() {
  return prisma.mediaFolder.findMany({
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    include: { _count: { select: { media: true } } },
  });
}

export async function createMediaFolder(input: { name: string; parentId?: string | null }) {
  const name = input.name.trim();
  const slug = slugifyMediaLabel(name);

  if (!name || !slug) {
    throw new Error('Folder name is required.');
  }

  return prisma.mediaFolder.create({
    data: {
      name,
      slug,
      parentId: input.parentId || null,
    },
  });
}

export async function listMediaTags(query?: string) {
  return prisma.mediaTag.findMany({
    where: query
      ? {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { slug: { contains: query, mode: 'insensitive' } },
          ],
        }
      : undefined,
    orderBy: { name: 'asc' },
    include: { _count: { select: { media: true } } },
  });
}

export async function findOrCreateMediaTags(names: string[]) {
  const uniqueNames = Array.from(new Set(names.map((name) => name.trim()).filter(Boolean))).slice(0, 20);
  const tags: MediaTag[] = [];

  for (const name of uniqueNames) {
    const slug = slugifyMediaLabel(name);

    if (!slug) {
      continue;
    }

    tags.push(
      await prisma.mediaTag.upsert({
        where: { slug },
        update: { name },
        create: { name, slug },
      }),
    );
  }

  return tags;
}

export async function assignMediaTags(mediaId: string, names: string[]) {
  const tags = await findOrCreateMediaTags(names);

  await prisma.mediaTagOnMedia.deleteMany({ where: { mediaId } });

  if (tags.length > 0) {
    await prisma.mediaTagOnMedia.createMany({
      data: tags.map((tag) => ({ mediaId, tagId: tag.id })),
      skipDuplicates: true,
    });
  }

  return tags;
}

export async function updateMediaMetadata(input: {
  mediaId: string;
  displayName?: string | null;
  altText?: string | null;
  caption?: string | null;
  credit?: string | null;
  status?: MediaStatus;
  folderId?: string | null;
  tags?: string[];
}) {
  const media = await prisma.media.update({
    where: { id: input.mediaId },
    data: {
      displayName: input.displayName?.trim() || null,
      altText: input.altText?.trim() || null,
      caption: input.caption?.trim() || null,
      credit: input.credit?.trim() || null,
      status: input.status,
      folderId: input.folderId || null,
    },
  });

  if (input.tags) {
    await assignMediaTags(input.mediaId, input.tags);
  }

  return media;
}

export async function deleteMediaRecord(mediaId: string) {
  const media = await prisma.media.findUniqueOrThrow({
    where: { id: mediaId },
    select: {
      id: true,
      mimeType: true,
      storageProvider: true,
      storageKey: true,
      usages: { select: { id: true } },
    },
  });

  await prisma.media.delete({ where: { id: mediaId } });

  return {
    media,
    usageCount: media.usages.length,
  };
}

export async function recordMediaUsage(input: {
  mediaId: string | null | undefined;
  entityType: string;
  entityId: string;
  fieldName: string;
}) {
  await prisma.mediaUsage.deleteMany({
    where: {
      entityType: input.entityType,
      entityId: input.entityId,
      fieldName: input.fieldName,
    },
  });

  if (!input.mediaId) {
    return null;
  }

  return prisma.mediaUsage.upsert({
    where: {
      mediaId_entityType_entityId_fieldName: {
        mediaId: input.mediaId,
        entityType: input.entityType,
        entityId: input.entityId,
        fieldName: input.fieldName,
      },
    },
    update: {},
    create: {
      mediaId: input.mediaId,
      entityType: input.entityType,
      entityId: input.entityId,
      fieldName: input.fieldName,
    },
  });
}

export function mediaTagNamesFromFormData(formData: FormData) {
  const rawValues = formData.getAll('tags').flatMap((value) => (typeof value === 'string' ? value.split(',') : []));

  return Array.from(new Set(rawValues.map((value) => value.trim()).filter(Boolean)));
}

export function serializeMediaItem(item: Awaited<ReturnType<typeof listMedia>>['items'][number]) {
  return {
    ...item,
    sizeBytes: item.sizeBytes ? Number(item.sizeBytes) : null,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
    tags: item.tags.map((tagOnMedia) => tagOnMedia.tag),
    usageCount: item.usages.length,
  };
}
