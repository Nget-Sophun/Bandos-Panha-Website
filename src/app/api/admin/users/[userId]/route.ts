import { revalidatePath } from 'next/cache';

import { UserStatus } from '../../../../../../generated/prisma/client';
import { hashPassword, roleKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import {
  getValidRoleRecords,
  normalizeEmail,
  preventSelfDisable,
  redirectTo,
  redirectWithError,
  requireUsersManagePermission,
  selectedRoleKeys,
  stringValue,
  validateRoleSelection,
  wouldRemoveLastActiveSuperAdmin,
} from '../user-api-helpers';

type UserItemRouteProps = {
  params: Promise<{
    userId: string;
  }>;
};

const protectedSuperAdminEmail = 'admin@bandospanha.com';

function isUserStatus(value: string): value is UserStatus {
  return Object.values(UserStatus).includes(value as UserStatus);
}

export async function POST(request: Request, { params }: UserItemRouteProps) {
  const { userId } = await params;
  const permissionResult = await requireUsersManagePermission();

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const formData = await request.formData();
  const intent = stringValue(formData, '_action');

  if (intent === 'delete') {
    const targetUser = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    if (!targetUser) {
      return redirectWithError(request, '/admin/users', 'Admin user not found.');
    }

    if (targetUser.roles.some((userRole) => userRole.role.key === roleKeys.superAdmin)) {
      return redirectWithError(request, '/admin/users', 'Super Admin users cannot be deleted.');
    }

    if (permissionResult.admin.id === userId) {
      return redirectWithError(request, '/admin/users', 'You cannot delete your own admin account.');
    }

    try {
      await prisma.user.delete({ where: { id: userId } });
    } catch {
      return redirectWithError(request, '/admin/users', 'This user is linked to site content and cannot be deleted.');
    }

    revalidatePath('/admin/users');
    return redirectTo(request, '/admin/users?saved=1');
  }

  const existing = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      roles: {
        include: {
          role: true,
        },
      },
    },
  });

  if (!existing) {
    return redirectWithError(request, '/admin/users', 'Admin user not found.');
  }

  if (
    existing.email.toLowerCase() === protectedSuperAdminEmail &&
    existing.roles.some((userRole) => userRole.role.key === roleKeys.superAdmin)
  ) {
    return redirectWithError(request, '/admin/users', 'The primary Super Admin account cannot be edited.');
  }

  const name = stringValue(formData, 'name');
  const email = normalizeEmail(stringValue(formData, 'email'));
  const password = stringValue(formData, 'password');
  const status = stringValue(formData, 'status');
  const roleSelection = selectedRoleKeys(formData);
  const roles = await getValidRoleRecords(roleSelection);
  const roleError = validateRoleSelection({ selectedKeys: roleSelection, validRoles: roles });

  if (!name || !email) {
    return redirectWithError(request, '/admin/users', 'Name and email are required.');
  }

  if (!email.includes('@')) {
    return redirectWithError(request, '/admin/users', 'Email must be valid.');
  }

  if (!isUserStatus(status)) {
    return redirectWithError(request, '/admin/users', 'Choose a valid user status.');
  }

  if (password && password.length < 10) {
    return redirectWithError(request, '/admin/users', 'New password must be at least 10 characters.');
  }

  if (roleError) {
    return redirectWithError(request, '/admin/users', roleError);
  }

  if (preventSelfDisable({ admin: permissionResult.admin, targetUserId: userId, nextStatus: status })) {
    return redirectWithError(request, '/admin/users', 'You cannot disable your own admin account.');
  }

  if (
    await wouldRemoveLastActiveSuperAdmin({
      userId,
      nextStatus: status,
      nextRoleKeys: roleSelection,
    })
  ) {
    return redirectWithError(request, '/admin/users', 'Keep at least one active Super Admin.');
  }

  const emailOwner = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (emailOwner && emailOwner.id !== userId) {
    return redirectWithError(request, '/admin/users', 'Another admin user already has that email.');
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        name,
        email,
        status,
        ...(password
          ? {
              passwordHash: hashPassword(password),
              passwordChangedAt: new Date(),
            }
          : {}),
      },
    }),
    prisma.userRole.deleteMany({
      where: { userId },
    }),
    prisma.userRole.createMany({
      data: roles.map((role) => ({
        userId,
        roleId: role.id,
      })),
    }),
  ]);

  revalidatePath('/admin/users');

  return redirectTo(request, '/admin/users?saved=1');
}
