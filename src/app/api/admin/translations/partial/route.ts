import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { normalizeTranslationKey } from '@/i18n/public-site-translations';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { getCurrentAdminUser, hasPermission, permissionKeys } from '@/lib/auth';
import { saveKhmerTranslationUpdates } from '@/lib/i18n/public-language-settings';

function safeReturnPath(value: FormDataEntryValue | null) {
  if (typeof value !== 'string' || !value.startsWith('/admin')) {
    return '/admin';
  }

  return value;
}

function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

export async function POST(request: Request) {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(admin, permissionKeys.contentUpdate) && !hasPermission(admin, permissionKeys.settingsUpdate)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const formData = await request.formData();
  const returnTo = safeReturnPath(formData.get('returnTo'));
  const englishValues = formData.getAll('english');
  const khmerValues = formData.getAll('khmer');

  if (englishValues.length !== khmerValues.length) {
    const url = buildAdminRedirectUrl(request, returnTo);
    url.searchParams.set('translationError', 'Translation form data was incomplete. Please try saving again.');
    return NextResponse.redirect(url, 303);
  }

  const translations: Record<string, string> = {};

  englishValues.forEach((englishValue, index) => {
    if (typeof englishValue !== 'string') {
      return;
    }

    const khmerValue = khmerValues[index];
    translations[normalizeTranslationKey(englishValue)] =
      typeof khmerValue === 'string' ? khmerValue.trim() : '';
  });

  await saveKhmerTranslationUpdates({ translations, adminId: admin.id });

  revalidatePath('/', 'layout');

  const url = buildAdminRedirectUrl(request, returnTo);
  url.searchParams.set('translationsSaved', '1');
  return redirectTo(request, `${url.pathname}${url.search}`);
}
