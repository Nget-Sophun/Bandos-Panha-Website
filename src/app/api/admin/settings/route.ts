import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { MediaStatus, Prisma, SettingValueType } from '../../../../../generated/prisma/client';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { permissionKeys } from '@/lib/auth';
import { getCurrentAdminUser, hasPermission } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { siteSettingDefinitions } from '@/lib/settings';

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

function redirectWithError(request: Request, message: string) {
  const url = buildAdminRedirectUrl(request, '/admin/settings');
  url.searchParams.set('error', message);

  return NextResponse.redirect(url, 303);
}

function stringValue(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === 'string' ? value.trim() : '';
}

function isValidUrl(value: string) {
  if (!value) {
    return true;
  }

  try {
    const url = new URL(value);

    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(admin, permissionKeys.settingsUpdate)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const formData = await request.formData();

  for (const definition of siteSettingDefinitions) {
    const value = stringValue(formData, definition.key);

    if (definition.valueType === SettingValueType.MEDIA) {
      const mediaId = value || null;

      if (mediaId) {
        const media = await prisma.media.findFirst({
          where: {
            id: mediaId,
            mimeType: {
              startsWith: 'image/',
            },
            status: MediaStatus.APPROVED,
          },
          select: {
            id: true,
          },
        });

        if (!media) {
          return redirectWithError(request, `${definition.label} must be an approved image from the media library.`);
        }
      }

      await prisma.siteSetting.upsert({
        where: { key: definition.key },
        update: {
          label: definition.label,
          group: definition.group,
          valueType: definition.valueType,
          valueString: null,
          valueNumber: null,
          valueBoolean: null,
          valueJson: Prisma.JsonNull,
          mediaId,
          isPublic: true,
          updatedById: admin.id,
        },
        create: {
          key: definition.key,
          label: definition.label,
          group: definition.group,
          valueType: definition.valueType,
          mediaId,
          isPublic: true,
          updatedById: admin.id,
        },
      });

      continue;
    }

    if (definition.inputType === 'url' && !isValidUrl(value)) {
      return redirectWithError(request, `${definition.label} must be a valid http or https URL.`);
    }

    if (definition.inputType === 'email' && value && !value.includes('@')) {
      return redirectWithError(request, `${definition.label} must be a valid email address.`);
    }

    await prisma.siteSetting.upsert({
      where: { key: definition.key },
      update: {
        label: definition.label,
        group: definition.group,
        valueType: definition.valueType,
        valueString: value || null,
        valueNumber: null,
        valueBoolean: null,
        valueJson: Prisma.JsonNull,
        mediaId: null,
        isPublic: true,
        updatedById: admin.id,
      },
      create: {
        key: definition.key,
        label: definition.label,
        group: definition.group,
        valueType: definition.valueType,
        valueString: value || null,
        isPublic: true,
        updatedById: admin.id,
      },
    });
  }

  revalidatePath('/admin/settings');
  revalidatePath('/');
  revalidatePath('/contact');
  revalidatePath('/opengraph-image');
  revalidatePath('/twitter-image');
  revalidatePath('/sitemap.xml');

  return redirectTo(request, '/admin/settings?saved=1');
}
