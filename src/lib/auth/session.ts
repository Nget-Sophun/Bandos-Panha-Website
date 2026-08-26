import { createHmac, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { UserStatus } from '../../../generated/prisma/client';
import { adminSessionCookieName } from './constants';
import { prisma } from '@/lib/db';

const fallbackSessionHours = 8;

export type CurrentAdminUser = {
  id: string;
  name: string;
  email: string;
  roleKeys: string[];
  permissionKeys: string[];
};

export function hashSessionToken(token: string) {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error('AUTH_SECRET is required before using admin sessions.');
  }

  return createHmac('sha256', secret).update(token).digest('hex');
}

export function createSessionToken() {
  return randomBytes(32).toString('base64url');
}

export function getAdminSessionMaxAgeSeconds() {
  const configuredHours = Number(process.env.ADMIN_SESSION_TTL_HOURS ?? fallbackSessionHours);
  const hours = Number.isFinite(configuredHours) && configuredHours > 0 ? configuredHours : fallbackSessionHours;

  return Math.floor(hours * 60 * 60);
}

export function getAdminSessionExpiresAt() {
  return new Date(Date.now() + getAdminSessionMaxAgeSeconds() * 1000);
}

export async function setAdminSessionCookie(token: string) {
  const cookieStore = await cookies();

  cookieStore.set(adminSessionCookieName, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: getAdminSessionMaxAgeSeconds(),
  });
}

export async function clearAdminSessionCookie() {
  const cookieStore = await cookies();

  cookieStore.delete(adminSessionCookieName);
}

export async function createAdminSession(userId: string) {
  const token = createSessionToken();
  const sessionTokenHash = hashSessionToken(token);

  await prisma.session.create({
    data: {
      userId,
      sessionTokenHash,
      expiresAt: getAdminSessionExpiresAt(),
      lastSeenAt: new Date(),
    },
  });

  await setAdminSessionCookie(token);
}

export async function destroyCurrentAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(adminSessionCookieName)?.value;

  if (token) {
    await prisma.session.deleteMany({
      where: {
        sessionTokenHash: hashSessionToken(token),
      },
    });
  }

  await clearAdminSessionCookie();
}

export async function getCurrentAdminUser(): Promise<CurrentAdminUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(adminSessionCookieName)?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.session.findUnique({
    where: {
      sessionTokenHash: hashSessionToken(token),
    },
    include: {
      user: {
        include: {
          roles: {
            include: {
              role: {
                include: {
                  permissions: {
                    include: {
                      permission: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!session || session.expiresAt <= new Date() || session.user.status !== UserStatus.ACTIVE) {
    return null;
  }

  await prisma.session.update({
    where: {
      id: session.id,
    },
    data: {
      lastSeenAt: new Date(),
    },
  });

  const roleKeys = session.user.roles.map((userRole) => userRole.role.key);
  const permissionKeys = Array.from(
    new Set(
      session.user.roles.flatMap((userRole) =>
        userRole.role.permissions.map((rolePermission) => rolePermission.permission.key),
      ),
    ),
  );

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    roleKeys,
    permissionKeys,
  };
}

export async function requireAdminUser() {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    redirect('/admin/login');
  }

  return admin;
}
