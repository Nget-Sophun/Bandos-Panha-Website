import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, CheckCircle2, EyeOff, Plus, Search, UsersRound } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { statusBadgeClassName, statusLabel } from '@/lib/about-content';

export const metadata: Metadata = {
  title: 'Admin Staff',
};

export const dynamic = 'force-dynamic';

type AdminStaffPageProps = {
  searchParams?: Promise<{ error?: string }>;
};

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(value) : 'Not set';
}

export default async function AdminStaffPage({ searchParams }: AdminStaffPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canCreate = hasPermission(admin, permissionKeys.contentCreate);
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);
  const profiles = await prisma.staffProfile.findMany({
    include: {
      photo: true,
      updatedBy: { select: { name: true } },
    },
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        actions={canCreate ? (
          <Link className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#073f28]" href="/admin/staff/new">
            <Plus aria-hidden className="h-4 w-4" /> New Staff
          </Link>
        ) : null}
        description="Manage leadership and staff profiles, sorting, photos, contact visibility, and publishing."
        title="Staff"
      />
      {params.error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{params.error}</div> : null}
      <AdminCard className="overflow-hidden">
        {profiles.length === 0 ? (
          <div className="p-5"><EmptyState description="Create the first staff profile." icon={Search} title="No staff profiles yet" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]">
                <tr><th className="px-5 py-4">Staff</th><th className="px-5 py-4">Group</th><th className="px-5 py-4">Image</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Updated</th><th className="px-5 py-4 text-right">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-[#edf3ef]">
                {profiles.map((profile) => (
                  <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={profile.id}>
                    <td className="px-5 py-4"><div className="font-semibold text-[#0f3d2e]">{profile.name}</div><div className="mt-1 text-xs text-[#607268]">{profile.title} {profile.department ? `/${profile.department}` : ''}</div></td>
                    <td className="px-5 py-4 text-[#42544b]">{profile.staffGroup}<div className="mt-1 text-xs text-[#607268]">Sort {profile.sortOrder}</div></td>
                    <td className="px-5 py-4 text-[#42544b]">{profile.photo?.displayName ?? profile.photo?.fileName ?? 'No image'}</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(profile.status)}`}>{statusLabel(profile.status)}</span></td>
                    <td className="px-5 py-4 text-[#42544b]"><div>{formatDate(profile.updatedAt)}</div><div className="mt-1 text-xs text-[#607268]">{profile.updatedBy?.name ?? 'System'}</div></td>
                    <td className="px-5 py-4"><div className="flex justify-end gap-2">
                      <Link className="rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" href={`/admin/staff/${profile.id}/edit`}>Edit</Link>
                      {canPublish && profile.status !== ContentStatus.PUBLISHED ? <form action={`/api/admin/staff/${profile.id}/status`} method="POST"><input name="intent" type="hidden" value="publish" /><button className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" type="submit"><CheckCircle2 className="h-3.5 w-3.5" />Publish</button></form> : null}
                      {canPublish && profile.status === ContentStatus.PUBLISHED ? <form action={`/api/admin/staff/${profile.id}/status`} method="POST"><input name="intent" type="hidden" value="unpublish" /><button className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" type="submit"><EyeOff className="h-3.5 w-3.5" />Unpublish</button></form> : null}
                      {canArchive && profile.status !== ContentStatus.ARCHIVED ? <form action={`/api/admin/staff/${profile.id}/status`} method="POST"><input name="intent" type="hidden" value="archive" /><button className="inline-flex items-center gap-1 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f]" type="submit"><Archive className="h-3.5 w-3.5" />Archive</button></form> : null}
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>
    </div>
  );
}
