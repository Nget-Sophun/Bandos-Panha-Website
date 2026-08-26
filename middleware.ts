import { NextRequest, NextResponse } from 'next/server';

import { adminSessionCookieName } from '@/lib/auth/constants';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  const hasAdminSessionCookie = request.cookies.has(adminSessionCookieName);

  if (!hasAdminSessionCookie) {
    const loginUrl = buildAdminRedirectUrl(request, '/admin/login');
    loginUrl.searchParams.set('next', `${pathname}${search}`);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
