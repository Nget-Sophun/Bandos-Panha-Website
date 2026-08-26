import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys } from '@/lib/auth';
import { parseAboutPageFormData, saveAboutPageContent } from '@/lib/about-content';
import { recordMediaUsage } from '@/lib/media';

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

function redirectWithError(request: Request, message: string) {
  const url = buildAdminRedirectUrl(request, '/admin/about-bandos-panha');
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
  const parsed = parseAboutPageFormData(formData);

  if (!parsed.ok) {
    return redirectWithError(request, parsed.message);
  }

  const setting = await saveAboutPageContent({
    content: parsed.content,
    adminId: admin.id,
  });

  await Promise.all([
    recordMediaUsage({
      mediaId: parsed.content.hero.image.mediaId,
      entityType: 'SiteSetting',
      entityId: setting.id,
      fieldName: 'aboutHeroImage',
    }),
    recordMediaUsage({
      mediaId: parsed.content.overview.image.mediaId,
      entityType: 'SiteSetting',
      entityId: setting.id,
      fieldName: 'aboutOverviewImage',
    }),
    recordMediaUsage({
      mediaId: parsed.content.philosophy.image.mediaId,
      entityType: 'SiteSetting',
      entityId: setting.id,
      fieldName: 'aboutPhilosophyImage',
    }),
    ...parsed.content.curriculum.paths.map((path, index) =>
      recordMediaUsage({
        mediaId: path.image.mediaId,
        entityType: 'SiteSetting',
        entityId: setting.id,
        fieldName: `aboutCurriculumPath${index + 1}Image`,
      }),
    ),
  ]);

  revalidatePath('/admin/about-bandos-panha');
  revalidatePath('/about/bandos-panha');
  revalidatePath('/sitemap.xml');

  return redirectTo(request, '/admin/about-bandos-panha?saved=1');
}
