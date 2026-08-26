import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys } from '@/lib/auth';
import { parseHomePageFormData, saveHomePageContent } from '@/lib/home-content';
import { recordMediaUsage } from '@/lib/media';

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

function redirectWithError(request: Request, message: string) {
  const url = buildAdminRedirectUrl(request, '/admin/home');
  url.searchParams.set('error', message);

  return NextResponse.redirect(url, 303);
}

export async function POST(request: Request) {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(admin, permissionKeys.contentUpdate)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const formData = await request.formData();
  const parsed = parseHomePageFormData(formData);

  if (!parsed.ok) {
    return redirectWithError(request, parsed.message);
  }

  const setting = await saveHomePageContent({
    content: parsed.content,
    adminId: admin.id,
  });

  await Promise.all([
    recordMediaUsage({
      mediaId: parsed.content.hero.poster.mediaId,
      entityType: 'SiteSetting',
      entityId: setting.id,
      fieldName: 'homeHeroPoster',
    }),
    recordMediaUsage({
      mediaId: parsed.content.intro.image.mediaId,
      entityType: 'SiteSetting',
      entityId: setting.id,
      fieldName: 'homeIntroImage',
    }),
    ...parsed.content.partners.logos.map((logo, index) =>
      recordMediaUsage({
        mediaId: logo.image.mediaId,
        entityType: 'SiteSetting',
        entityId: setting.id,
        fieldName: `homePartnerLogo${index + 1}`,
      }),
    ),
    ...parsed.content.gallery.images.map((image, index) =>
      recordMediaUsage({
        mediaId: image.mediaId,
        entityType: 'SiteSetting',
        entityId: setting.id,
        fieldName: `homeGalleryImage${index + 1}`,
      }),
    ),
  ]);

  revalidatePath('/admin/home');
  revalidatePath('/');
  revalidatePath('/sitemap.xml');

  return redirectTo(request, '/admin/home?saved=1');
}
