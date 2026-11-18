import { NextRequest, NextResponse } from 'next/server';

import { adminSessionCookieName } from '@/lib/auth/constants';
import { buildAdminRedirectUrl } from '@/lib/admin/redirects';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Protect internal Admin API routes
  if (pathname.startsWith('/api/admin')) {
    // Whitelist login endpoint
    if (pathname === '/api/admin/auth/login') {
      return NextResponse.next();
    }

    const sessionCookie = request.cookies.get(adminSessionCookieName)?.value;
    if (!sessionCookie || !sessionCookie.trim()) {
      return NextResponse.json(
        { error: 'Unauthorized: Valid admin session required.' },
        {
          status: 401,
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate',
          },
        },
      );
    }

    return NextResponse.next();
  }

  // Allow admin login page without redirecting
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  // Protect admin UI routes
  const sessionCookie = request.cookies.get(adminSessionCookieName)?.value;
  if (!sessionCookie || !sessionCookie.trim()) {
    const loginUrl = buildAdminRedirectUrl(request, '/admin/login');
    loginUrl.searchParams.set('next', `${pathname}${search}`);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
