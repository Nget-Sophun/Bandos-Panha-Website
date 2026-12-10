import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { MediaStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { deleteMediaObject, deleteMediaRecord, mediaTagNamesFromFormData, updateMediaMetadata } from '@/lib/media';
import { redirectTo, redirectWithError, requirePermission, stringValue } from '../media-api-helpers';

type MediaItemRouteProps = {
  params: Promise<{
    mediaId: string;
  }>;
};

export async function POST(request: Request, { params }: MediaItemRouteProps) {
  const { mediaId } = await params;
  const permissionResult = await requirePermission(permissionKeys.mediaUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const formData = await request.formData();
  const returnTo = new URL(request.url).searchParams.get('returnTo');
  const returnPath = returnTo?.startsWith('/admin/') ? returnTo : '/admin/media';

  if (stringValue(formData, '_action') === 'delete') {
    const usageCount = await prisma.mediaUsage.count({ where: { mediaId } });

    if (usageCount > 0 && stringValue(formData, 'confirmDelete') !== 'yes') {
      return redirectWithError(
        request,
        returnPath,
        `This media item is used in ${usageCount} place${usageCount === 1 ? '' : 's'}. Confirm delete before trying again.`,
      );
    }

    const deleted = await deleteMediaRecord(mediaId);

    try {
      await deleteMediaObject({
        storageProvider: deleted.media.storageProvider,
        storageKey: deleted.media.storageKey,
        mimeType: deleted.media.mimeType,
      });
    } catch (error) {
      console.error('Failed to remove stored media object after deleting database record.', error);
    }

    revalidateMediaPaths();
    return redirectTo(request, returnPath);
  }

  const status = stringValue(formData, 'status');

  if (!Object.values(MediaStatus).includes(status as MediaStatus)) {
    return redirectWithError(request, returnPath, 'Choose a valid media status.');
  }

  if (status === MediaStatus.ARCHIVED && stringValue(formData, 'confirmArchive') !== 'yes') {
    const usageCount = await prisma.mediaUsage.count({ where: { mediaId } });

    if (usageCount > 0) {
      return redirectWithError(request, returnPath, `This media item is used in ${usageCount} place${usageCount === 1 ? '' : 's'}. Confirm archive before trying again.`);
    }
  }

  await updateMediaMetadata({
    mediaId,
    displayName: stringValue(formData, 'displayName'),
    altText: stringValue(formData, 'altText'),
    caption: stringValue(formData, 'caption'),
    credit: stringValue(formData, 'credit'),
    status: status as MediaStatus,
    folderId: stringValue(formData, 'folderId') || null,
    tags: mediaTagNamesFromFormData(formData),
  });

  revalidateMediaPaths();

  return redirectTo(request, returnPath);
}

export async function PATCH(request: Request, { params }: MediaItemRouteProps) {
  const { mediaId } = await params;
  const permissionResult = await requirePermission(permissionKeys.mediaUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const body = (await request.json()) as {
    displayName?: string | null;
    altText?: string | null;
    caption?: string | null;
    credit?: string | null;
    status?: MediaStatus;
    folderId?: string | null;
    tags?: string[];
  };

  if (body.status && !Object.values(MediaStatus).includes(body.status)) {
    return NextResponse.json({ error: 'Choose a valid media status.' }, { status: 400 });
  }

  const media = await updateMediaMetadata({
    mediaId,
    displayName: body.displayName,
    altText: body.altText,
    caption: body.caption,
    credit: body.credit,
    status: body.status,
    folderId: body.folderId,
    tags: body.tags,
  });

  revalidatePath('/admin/media');

  return NextResponse.json({ item: media });
}

export async function DELETE(request: Request, { params }: MediaItemRouteProps) {
  const { mediaId } = await params;
  const permissionResult = await requirePermission(permissionKeys.mediaUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const usageCount = await prisma.mediaUsage.count({ where: { mediaId } });

  if (usageCount > 0) {
    return NextResponse.json(
      { error: `This media item is used in ${usageCount} place${usageCount === 1 ? '' : 's'}.` },
      { status: 409 },
    );
  }

  const deleted = await deleteMediaRecord(mediaId);
  await deleteMediaObject({
    storageProvider: deleted.media.storageProvider,
    storageKey: deleted.media.storageKey,
    mimeType: deleted.media.mimeType,
  });
  revalidateMediaPaths();

  return NextResponse.json({ ok: true });
}

function revalidateMediaPaths() {
  revalidatePath('/admin/media');
  revalidatePath('/');
  revalidatePath('/news-and-events');
  revalidatePath('/campuses');
  revalidatePath('/programs');
  revalidatePath('/admission');
  revalidatePath('/tuition-fee');
  revalidatePath('/about/award-and-certification');
  revalidatePath('/about/government-and-staff');
  revalidatePath('/about/policies-and-terms');
}
