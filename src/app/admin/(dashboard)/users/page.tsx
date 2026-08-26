import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';

import { UserStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { hasPermission, permissionKeys, requireAdminUser, roleKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { UsersManagementPanel } from './UsersManagementPanel';

export const metadata: Metadata = {
  title: 'Admin Users',
};

const protectedSuperAdminEmail = 'admin@bandospanha.com';

type AdminUsersPageProps = {
  searchParams?: Promise<{
    error?: string;
    saved?: string;
  }>;
};

export default async function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  const admin = await requireAdminUser();

  if (!hasPermission(admin, permissionKeys.usersManage)) {
    redirect('/admin');
  }

  const params = (await searchParams) ?? {};
  const [users, roles, activeSuperAdminCount] = await Promise.all([
    prisma.user.findMany({
      include: {
        roles: {
          include: {
            role: true,
          },
          orderBy: {
            role: {
              name: 'asc',
            },
          },
        },
      },
      orderBy: [{ status: 'asc' }, { name: 'asc' }],
    }),
    prisma.role.findMany({
      orderBy: [{ isSystem: 'desc' }, { name: 'asc' }],
    }),
    prisma.user.count({
      where: {
        status: UserStatus.ACTIVE,
        roles: {
          some: {
            role: {
              key: roleKeys.superAdmin,
            },
          },
        },
      },
    }),
  ]);
  const roleOptions = roles.map((role) => ({
    id: role.id,
    key: role.key,
    name: role.name,
  }));
  const userItems = users.map((user) => ({
    canDelete: user.id !== admin.id && !user.roles.some((userRole) => userRole.role.key === roleKeys.superAdmin),
    canEdit: user.email.toLowerCase() !== protectedSuperAdminEmail,
    id: user.id,
    name: user.name,
    email: user.email,
    status: user.status,
    roleKeys: user.roles.map((userRole) => userRole.role.key),
    roleNames: user.roles.map((userRole) => userRole.role.name),
    isCurrentUser: user.id === admin.id,
  }));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Create admin users, assign roles, reset passwords, and disable access while keeping at least one active Super Admin."
        title="User Management"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      {params.saved ? (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          User changes saved.
        </div>
      ) : null}

      <AdminCard className="p-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#e6f0ea] text-[#00502e]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#0f3d2e]">Admin Safety</h2>
            <p className="mt-1 text-sm leading-6 text-[#607268]">
              Active Super Admins: <span className="font-semibold text-[#0f3d2e]">{activeSuperAdminCount}</span>. The system blocks disabling or removing the Super Admin role from the last active Super Admin.
            </p>
          </div>
        </div>
      </AdminCard>

      <UsersManagementPanel roles={roleOptions} users={userItems} />
    </div>
  );
}
