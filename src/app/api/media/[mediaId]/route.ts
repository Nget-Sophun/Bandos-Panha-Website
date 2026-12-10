import { NextResponse } from 'next/server';

import { MediaStatus } from '../../../../../generated/prisma/client';
import { getCurrentAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { readMediaObject } from '@/lib/media';

export const runtime = 'nodejs';

type MediaRouteProps = {
  params: Promise<{
    mediaId: string;
  }>;
};

function contentDisposition(fileName: string, mimeType: string) {
  const disposition = mimeType === 'application/pdf' ? 'inline' : 'inline';
  const safeName = fileName.replaceAll(/["\r\n]/g, '');

  return `${disposition}; filename="${safeName}"`;
}

export async function GET(_request: Request, { params }: MediaRouteProps) {
  const { mediaId } = await params;
  const [media, admin] = await Promise.all([
    prisma.media.findFirst({
      where: {
        id: mediaId,
        status: {
          not: MediaStatus.ARCHIVED,
        },
      },
      select: {
        fileName: true,
        mimeType: true,
        status: true,
        storageProvider: true,
        storageKey: true,
        url: true,
        sourceUrl: true,
      },
    }),
    getCurrentAdminUser(),
  ]);

  if (!media || (media.status !== MediaStatus.APPROVED && !admin)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  if (media.storageProvider === 'external') {
    return NextResponse.redirect(media.url);
  }

  if (
    media.storageProvider === 'cloudinary' &&
    media.status === MediaStatus.APPROVED &&
    media.sourceUrl &&
    media.sourceUrl.startsWith('https://res.cloudinary.com/') &&
    media.mimeType.startsWith('image/')
  ) {
    return NextResponse.redirect(media.sourceUrl, {
      status: 307,
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  }

  if (!media.storageKey) {
    return NextResponse.json({ error: 'Media file is unavailable' }, { status: 404 });
  }

  try {
    const object = await readMediaObject({
      storageProvider: media.storageProvider,
      storageKey: media.storageKey,
      mimeType: media.mimeType,
      sourceUrl: media.sourceUrl,
    });

    return new NextResponse(object.body, {
      headers: {
        'Cache-Control':
          media.status === MediaStatus.APPROVED
            ? 'public, max-age=31536000, immutable'
            : 'private, no-store',
        'Content-Disposition': contentDisposition(media.fileName, media.mimeType),
        'Content-Length': String(object.contentLength),
        'Content-Type': media.mimeType,
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Media file is unavailable' }, { status: 404 });
  }
}
