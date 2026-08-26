import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, CheckCircle2, EyeOff, MapPin, Plus, Search } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { campusStatusLabel } from '@/lib/campuses';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Campuses',
};

type AdminCampusesPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

function statusBadgeClassName(status: ContentStatus) {
  switch (status) {
    case ContentStatus.PUBLISHED:
      return 'bg-[#e6f0ea] text-[#00502e]';
    case ContentStatus.REVIEW:
      return 'bg-[#f1e8d0] text-[#765f2d]';
    case ContentStatus.ARCHIVED:
      return 'bg-[#eeeeee] text-[#555555]';
    case ContentStatus.DRAFT:
    default:
      return 'bg-[#edf3ef] text-[#4f6258]';
  }
}

function formatDate(value: Date | null) {
  return value
    ? new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
      }).format(value)
    : 'Not set';
}

export default async function AdminCampusesPage({ searchParams }: AdminCampusesPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canCreate = hasPermission(admin, permissionKeys.contentCreate);
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);

  const campuses = await prisma.campus.findMany({
    include: {
      featuredImage: true,
      programs: true,
      media: true,
      updatedBy: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [{ sortOrder: 'asc' }, { campusNumber: 'asc' }, { updatedAt: 'desc' }],
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        actions={
          canCreate ? (
            <Link
              className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#073f28]"
              href="/admin/campuses/new"
            >
              <Plus aria-hidden className="h-4 w-4" />
              New Campus
            </Link>
          ) : null
        }
        description="Create, edit, publish, unpublish, archive, and manage campus locations, contact details, programs, featured images, and gallery media."
        title="Campuses"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      <AdminCard className="overflow-hidden">
        {campuses.length === 0 ? (
          <div className="p-5">
            <EmptyState
              description="Create the first campus record, then connect programs and media before publishing."
              icon={Search}
              title="No campus records yet"
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1040px] border-collapse text-left text-sm">
              <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]">
                <tr>
                  <th className="px-5 py-4">Campus</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Programs</th>
                  <th className="px-5 py-4">Gallery</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Updated</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3ef]">
                {campuses.map((campus) => (
                  <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={campus.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e6f0ea] text-[#00502e]">
                          <MapPin aria-hidden className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="font-semibold text-[#0f3d2e]">{campus.name}</div>
                          <div className="mt-1 text-xs text-[#607268]">/{campus.slug}</div>
                          {campus.featuredImage ? (
                            <div className="mt-2 text-xs text-[#607268]">
                              Image: {campus.featuredImage.displayName ?? campus.featuredImage.fileName}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">
                      <div>{campus.city ?? campus.province ?? 'Not set'}</div>
                      <div className="mt-1 text-xs text-[#607268]">{campus.address}</div>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">{campus.programs.length}</td>
                    <td className="px-5 py-4 text-[#42544b]">
                      {campus.media.filter((item) => item.role === 'gallery').length}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(campus.status)}`}>
                        {campusStatusLabel(campus.status)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">
                      <div>{formatDate(campus.updatedAt)}</div>
                      <div className="mt-1 text-xs text-[#607268]">{campus.updatedBy?.name ?? 'System'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          className="rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                          href={`/admin/campuses/${campus.id}/edit`}
                        >
                          Edit
                        </Link>
                        {canPublish && campus.status !== ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/campuses/${campus.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="publish" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                              type="submit"
                            >
                              <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
                              Publish
                            </button>
                          </form>
                        ) : null}
                        {canPublish && campus.status === ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/campuses/${campus.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="unpublish" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                              type="submit"
                            >
                              <EyeOff aria-hidden className="h-3.5 w-3.5" />
                              Unpublish
                            </button>
                          </form>
                        ) : null}
                        {canArchive && campus.status !== ContentStatus.ARCHIVED ? (
                          <form action={`/api/admin/campuses/${campus.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="archive" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f] transition hover:border-[#8a2f2f]"
                              type="submit"
                            >
                              <Archive aria-hidden className="h-3.5 w-3.5" />
                              Archive
                            </button>
                          </form>
                        ) : null}
                      </div>
                    </td>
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
