import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { redirectTo, requirePermission } from '../../media-api-helpers';

type MediaFolderRouteProps = {
  params: Promise<{
    folderId: string;
  }>;
};

function returnPath(request: Request) {
  const returnTo = new URL(request.url).searchParams.get('returnTo');
  return returnTo?.startsWith('/admin/') ? returnTo : '/admin/media';
}

async function deleteFolder(folderId: string) {
  await prisma.mediaFolder.delete({ where: { id: folderId } });
  revalidatePath('/admin/media');
}

export async function POST(request: Request, { params }: MediaFolderRouteProps) {
  const { folderId } = await params;
  const permissionResult = await requirePermission(permissionKeys.mediaUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  await deleteFolder(folderId);

  return redirectTo(request, returnPath(request));
}

export async function DELETE(request: Request, { params }: MediaFolderRouteProps) {
  const { folderId } = await params;
  const permissionResult = await requirePermission(permissionKeys.mediaUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  await deleteFolder(folderId);

  return NextResponse.json({ ok: true });
}
