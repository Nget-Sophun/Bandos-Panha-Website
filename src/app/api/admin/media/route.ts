import { randomUUID } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { MediaStatus } from '../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import {
  buildMediaStorageKey,
  assignMediaTags,
  getImageDimensions,
  listMedia,
  mediaTagNamesFromFormData,
  parseMediaListParams,
  serializeMediaItem,
  storeMediaObject,
  validateMediaSignature,
  validateUploadFile,
  type AllowedMediaType,
} from '@/lib/media';
import { redirectTo, redirectWithError, requirePermission, stringValue } from './media-api-helpers';

export const runtime = 'nodejs';

function buildDisplayName(fileName: string) {
  return fileName.replace(/\.[^.]+$/, '').replaceAll(/[-_]+/g, ' ').trim() || fileName;
}

function wantsJson(request: Request) {
  const url = new URL(request.url);
  return url.searchParams.get('format') === 'json' || request.headers.get('accept')?.includes('application/json');
}

function redirectBack(request: Request, fallback: string) {
  const formUrl = new URL(request.url);
  const returnTo = formUrl.searchParams.get('returnTo');

  if (returnTo?.startsWith('/admin/')) {
    return redirectTo(request, returnTo);
  }

  return redirectTo(request, fallback);
}

export async function GET(request: Request) {
  const permissionResult = await requirePermission(permissionKeys.contentRead);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const url = new URL(request.url);
  const result = await listMedia(parseMediaListParams(url.searchParams));

  return NextResponse.json({
    ...result,
    items: result.items.map(serializeMediaItem),
  });
}

export async function POST(request: Request) {
  const permissionResult = await requirePermission(permissionKeys.mediaUpload);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const formData = await request.formData();
  const file = formData.get('file');

  if (!(file instanceof File)) {
    if (wantsJson(request)) {
      return NextResponse.json({ error: 'Choose an image or PDF to upload.' }, { status: 400 });
    }

    return redirectWithError(request, '/admin/media', 'Choose an image or PDF to upload.');
  }

  const validation = validateUploadFile(file);

  if (!validation.ok) {
    if (wantsJson(request)) {
      return NextResponse.json({ error: validation.message }, { status: 400 });
    }

    return redirectWithError(request, '/admin/media', validation.message);
  }

  const contentType = validation.contentType as AllowedMediaType;
  const buffer = new Uint8Array(await file.arrayBuffer());
  const signature = validateMediaSignature(contentType, buffer);

  if (!signature.ok) {
    if (wantsJson(request)) {
      return NextResponse.json({ error: signature.message }, { status: 400 });
    }

    return redirectWithError(request, '/admin/media', signature.message);
  }

  const storageKey = buildMediaStorageKey(contentType);
  const stored = await storeMediaObject({
    buffer,
    contentType,
    storageKey,
  });
  const id = randomUUID();
  const displayName = stringValue(formData, 'displayName') || buildDisplayName(file.name);
  const status = stringValue(formData, 'status') === MediaStatus.DRAFT ? MediaStatus.DRAFT : MediaStatus.APPROVED;
  const folderId = stringValue(formData, 'folderId') || null;
  const dimensions = validation.config.kind === 'image' ? getImageDimensions(contentType, buffer) : { width: null, height: null };

  const media = await prisma.media.create({
    data: {
      id,
      fileName: file.name,
      displayName,
      mimeType: contentType,
      sizeBytes: file.size,
      width: dimensions.width,
      height: dimensions.height,
      storageProvider: stored.storageProvider,
      storageKey: stored.storageKey,
      url: `/api/media/${id}`,
      sourceUrl: stored.sourceUrl ?? null,
      altText: stringValue(formData, 'altText') || null,
      caption: stringValue(formData, 'caption') || null,
      credit: stringValue(formData, 'credit') || null,
      role: validation.config.kind,
      status,
      folderId,
      uploadedById: permissionResult.admin.id,
    },
  });
  const tags = mediaTagNamesFromFormData(formData);

  if (tags.length > 0) {
    await assignMediaTags(media.id, tags);
  }

  revalidatePath('/admin/media');

  if (wantsJson(request)) {
    const item = await prisma.media.findUniqueOrThrow({
      where: { id: media.id },
      include: {
        folder: true,
        tags: { include: { tag: true }, orderBy: { tag: { name: 'asc' } } },
        usages: true,
        uploadedBy: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json({ item: serializeMediaItem(item) }, { status: 201 });
  }

  return redirectBack(request, '/admin/media');
}
