import { NextResponse } from 'next/server';

import { permissionKeys } from '@/lib/auth';
import { findOrCreateMediaTags, listMediaTags } from '@/lib/media';
import { requirePermission } from '../media-api-helpers';

export async function GET(request: Request) {
  const permissionResult = await requirePermission(permissionKeys.contentRead);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const query = new URL(request.url).searchParams.get('q')?.trim();
  const tags = await listMediaTags(query);

  return NextResponse.json({ tags });
}

export async function POST(request: Request) {
  const permissionResult = await requirePermission(permissionKeys.mediaUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const formData = await request.formData();
  const name = formData.get('name');

  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ error: 'Tag name is required.' }, { status: 400 });
  }

  const [tag] = await findOrCreateMediaTags([name]);

  return NextResponse.json({ tag }, { status: 201 });
}
