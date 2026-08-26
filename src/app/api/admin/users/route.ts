import { revalidatePath } from 'next/cache';

import { UserStatus } from '../../../../../generated/prisma/client';
import { hashPassword } from '@/lib/auth';
import { prisma } from '@/lib/db';
import {
  getValidRoleRecords,
  normalizeEmail,
  redirectTo,
  redirectWithError,
  requireUsersManagePermission,
  selectedRoleKeys,
  stringValue,
  validateRoleSelection,
} from './user-api-helpers';

export async function POST(request: Request) {
  const permissionResult = await requireUsersManagePermission();

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const formData = await request.formData();
  const name = stringValue(formData, 'name');
  const email = normalizeEmail(stringValue(formData, 'email'));
  const password = stringValue(formData, 'password');
  const roleSelection = selectedRoleKeys(formData);
  const roles = await getValidRoleRecords(roleSelection);
  const roleError = validateRoleSelection({ selectedKeys: roleSelection, validRoles: roles });

  if (!name || !email || !password) {
    return redirectWithError(request, '/admin/users', 'Name, email, and password are required.');
  }

  if (!email.includes('@')) {
    return redirectWithError(request, '/admin/users', 'Email must be valid.');
  }

  if (password.length < 10) {
    return redirectWithError(request, '/admin/users', 'Temporary password must be at least 10 characters.');
  }

  if (roleError) {
    return redirectWithError(request, '/admin/users', roleError);
  }

  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existing) {
    return redirectWithError(request, '/admin/users', 'An admin user with that email already exists.');
  }

  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashPassword(password),
      status: UserStatus.ACTIVE,
      passwordChangedAt: new Date(),
      roles: {
        create: roles.map((role) => ({
          roleId: role.id,
        })),
      },
    },
  });

  revalidatePath('/admin/users');

  return redirectTo(request, '/admin/users?saved=1');
}
