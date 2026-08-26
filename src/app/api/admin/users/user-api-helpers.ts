import { NextResponse } from 'next/server';

import { buildAdminRedirectUrl } from '@/lib/admin/redirects';
import { roleKeys, type CurrentAdminUser, getCurrentAdminUser, hasPermission, permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function requireUsersManagePermission() {
  const admin = await getCurrentAdminUser();

  if (!admin) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }

  if (!hasPermission(admin, permissionKeys.usersManage)) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    };
  }

  return {
    ok: true as const,
    admin,
  };
}

export function redirectTo(request: Request, path: string) {
  return NextResponse.redirect(buildAdminRedirectUrl(request, path), 303);
}

export function redirectWithError(request: Request, path: string, message: string) {
  const url = buildAdminRedirectUrl(request, path);
  url.searchParams.set('error', message);

  return NextResponse.redirect(url, 303);
}

export function stringValue(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === 'string' ? value.trim() : '';
}

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function selectedRoleKeys(formData: FormData) {
  return Array.from(
    new Set(
      formData
        .getAll('roleKeys')
        .filter((value): value is string => typeof value === 'string')
        .map((value) => value.trim())
        .filter(Boolean),
    ),
  );
}

export async function getValidRoleRecords(keys: string[]) {
  return prisma.role.findMany({
    where: {
      key: {
        in: keys,
      },
    },
    select: {
      id: true,
      key: true,
    },
  });
}

export function validateRoleSelection(input: {
  selectedKeys: string[];
  validRoles: { key: string }[];
}) {
  if (input.selectedKeys.length === 0) {
    return 'Choose at least one role.';
  }

  const validKeys = new Set(input.validRoles.map((role) => role.key));
  const invalidKey = input.selectedKeys.find((key) => !validKeys.has(key));

  return invalidKey ? 'Choose valid roles only.' : null;
}

export async function wouldRemoveLastActiveSuperAdmin(input: {
  userId: string;
  nextStatus: 'ACTIVE' | 'DISABLED' | 'INVITED';
  nextRoleKeys: string[];
}) {
  const currentUser = await prisma.user.findUnique({
    where: { id: input.userId },
    select: {
      status: true,
      roles: {
        include: {
          role: true,
        },
      },
    },
  });

  if (!currentUser) {
    return false;
  }

  const currentlyActiveSuperAdmin =
    currentUser.status === 'ACTIVE' &&
    currentUser.roles.some((userRole) => userRole.role.key === roleKeys.superAdmin);
  const nextActiveSuperAdmin =
    input.nextStatus === 'ACTIVE' && input.nextRoleKeys.includes(roleKeys.superAdmin);

  if (!currentlyActiveSuperAdmin || nextActiveSuperAdmin) {
    return false;
  }

  const activeSuperAdmins = await prisma.user.count({
    where: {
      status: 'ACTIVE',
      roles: {
        some: {
          role: {
            key: roleKeys.superAdmin,
          },
        },
      },
    },
  });

  return activeSuperAdmins <= 1;
}

export function preventSelfDisable(input: {
  admin: CurrentAdminUser;
  targetUserId: string;
  nextStatus: string;
}) {
  return input.admin.id === input.targetUserId && input.nextStatus !== 'ACTIVE';
}
