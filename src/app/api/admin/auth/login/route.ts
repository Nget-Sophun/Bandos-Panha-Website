import { NextResponse } from 'next/server';

import { UserStatus } from '../../../../../../generated/prisma/client';
import { checkLoginRateLimit, clearLoginRateLimit } from '@/lib/auth/rate-limit';
import { createAdminSession, verifyPassword } from '@/lib/auth';
import { prisma } from '@/lib/db';

function normalizeEmail(email: unknown) {
  return typeof email === 'string' ? email.trim().toLowerCase() : '';
}

function normalizePassword(password: unknown) {
  return typeof password === 'string' ? password : '';
}

function getClientIp(request: Request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = normalizeEmail(body?.email);
  const password = normalizePassword(body?.password);
  const rateLimitKey = `${getClientIp(request)}:${email || 'unknown'}`;
  const rateLimit = checkLoginRateLimit(rateLimitKey);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: 'Too many login attempts. Please try again later.',
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(rateLimit.retryAfterSeconds ?? 60),
        },
      },
    );
  }

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      passwordHash: true,
      status: true,
    },
  });

  if (!user || user.status !== UserStatus.ACTIVE || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  await createAdminSession(user.id);
  clearLoginRateLimit(rateLimitKey);

  return NextResponse.json({
    ok: true,
    redirectTo: '/admin',
  });
}
