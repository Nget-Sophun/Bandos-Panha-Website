import { NextResponse } from 'next/server';

import { permissionKeys } from '@/lib/auth';
import { recordMediaUsage } from '@/lib/media';
import { requirePermission } from '../media-api-helpers';

export async function POST(request: Request) {
  const permissionResult = await requirePermission(permissionKeys.contentUpdate);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const body = (await request.json()) as {
    mediaId?: string | null;
    entityType?: string;
    entityId?: string;
    fieldName?: string;
  };

  if (!body.entityType || !body.entityId || !body.fieldName) {
    return NextResponse.json({ error: 'entityType, entityId, and fieldName are required.' }, { status: 400 });
  }

  const usage = await recordMediaUsage({
    mediaId: body.mediaId,
    entityType: body.entityType,
    entityId: body.entityId,
    fieldName: body.fieldName,
  });

  return NextResponse.json({ usage });
}
