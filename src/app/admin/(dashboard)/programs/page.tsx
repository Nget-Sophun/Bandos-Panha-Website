import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, CheckCircle2, EyeOff, GraduationCap, Search } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { managedProgramSlugs, programStatusLabel } from '@/lib/programs';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Programs',
};

type AdminProgramsPageProps = {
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

export default async function AdminProgramsPage({ searchParams }: AdminProgramsPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);

  const programs = await prisma.program.findMany({
    where: {
      slug: {
        in: [...managedProgramSlugs],
      },
    },
    include: {
      campuses: true,
      sections: true,
      featuredImage: true,
      updatedBy: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Manage the Khmer, English, and Chinese General Education program pages, including overview media, learning areas, levels, milestones, approach, benefits, gallery, brochure, CTA, and related campuses."
        title="Programs"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      <AdminCard className="overflow-hidden">
        {programs.length === 0 ? (
          <div className="p-5">
            <EmptyState
              description="Seed the three managed programs before editing public program pages."
              icon={Search}
              title="No managed programs found"
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]">
                <tr>
                  <th className="px-5 py-4">Program</th>
                  <th className="px-5 py-4">Range</th>
                  <th className="px-5 py-4">Campuses</th>
                  <th className="px-5 py-4">Levels</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Updated</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3ef]">
                {programs.map((program) => (
                  <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={program.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e6f0ea] text-[#00502e]">
                          <GraduationCap aria-hidden className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="font-semibold text-[#0f3d2e]">{program.name}</div>
                          <div className="mt-1 text-xs text-[#607268]">/{program.slug}</div>
                          {program.featuredImage ? (
                            <div className="mt-2 text-xs text-[#607268]">
                              Image: {program.featuredImage.displayName ?? program.featuredImage.fileName}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">
                      <div>{program.gradeRange ?? 'Not set'}</div>
                      <div className="mt-1 text-xs text-[#607268]">{program.ageRange ?? program.label ?? 'No label'}</div>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">{program.campuses.length}</td>
                    <td className="px-5 py-4 text-[#42544b]">
                      {program.sections.filter((section) => section.sectionType === 'level').length}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(program.status)}`}>
                        {programStatusLabel(program.status)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">
                      <div>{formatDate(program.updatedAt)}</div>
                      <div className="mt-1 text-xs text-[#607268]">{program.updatedBy?.name ?? 'System'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          className="rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                          href={`/admin/programs/${program.id}/edit`}
                        >
                          Edit
                        </Link>
                        {canPublish && program.status !== ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/programs/${program.id}/status`} method="POST">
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
                        {canPublish && program.status === ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/programs/${program.id}/status`} method="POST">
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
                        {canArchive && program.status !== ContentStatus.ARCHIVED ? (
                          <form action={`/api/admin/programs/${program.id}/status`} method="POST">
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
