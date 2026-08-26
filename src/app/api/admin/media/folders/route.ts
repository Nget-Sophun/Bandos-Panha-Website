import { NextResponse } from 'next/server';

import { permissionKeys } from '@/lib/auth';
import { createMediaFolder, listMediaFolders } from '@/lib/media';
import { redirectTo, requirePermission } from '../media-api-helpers';

function wantsJson(request: Request) {
  return request.headers.get('accept')?.includes('application/json');
}

export async function GET() {
  const permissionResult = await requirePermission(permissionKeys.contentRead);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const folders = await listMediaFolders();
  return NextResponse.json({ folders });
}

export async function POST(request: Request) {
  const permissionResult = await requirePermission(permissionKeys.mediaUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const formData = await request.formData();
  const name = formData.get('name');
  const parentId = formData.get('parentId');

  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ error: 'Folder name is required.' }, { status: 400 });
  }

  try {
    const folder = await createMediaFolder({
      name,
      parentId: typeof parentId === 'string' ? parentId : null,
    });

    if (wantsJson(request)) {
      return NextResponse.json({ folder }, { status: 201 });
    }

    return redirectTo(request, '/admin/media');
  } catch {
    return NextResponse.json({ error: 'A folder with that name already exists.' }, { status: 409 });
  }
}
