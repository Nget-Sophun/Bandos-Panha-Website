import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, Award, CheckCircle2, EyeOff, Plus, Search } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { statusBadgeClassName, statusLabel } from '@/lib/about-content';
import { prisma } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Admin Awards',
};

export const dynamic = 'force-dynamic';

type AdminAwardsPageProps = { searchParams?: Promise<{ error?: string }> };

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(value) : 'Not set';
}

export default async function AdminAwardsPage({ searchParams }: AdminAwardsPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canCreate = hasPermission(admin, permissionKeys.contentCreate);
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);
  const awards = await prisma.award.findMany({
    include: { media: true, document: true, updatedBy: { select: { name: true } } },
    orderBy: [{ sortOrder: 'asc' }, { awardDate: 'desc' }, { title: 'asc' }],
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader actions={canCreate ? <Link className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white" href="/admin/awards/new"><Plus className="h-4 w-4" /> New Award</Link> : null} description="Manage awards, certifications, recognition records, sorting, images, documents, and publishing." title="Awards" />
      {params.error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{params.error}</div> : null}
      <AdminCard className="overflow-hidden">
        {awards.length === 0 ? <div className="p-5"><EmptyState description="Create the first award or certification." icon={Search} title="No awards yet" /></div> : (
          <div className="overflow-x-auto"><table className="w-full min-w-[980px] border-collapse text-left text-sm">
            <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]"><tr><th className="px-5 py-4">Award</th><th className="px-5 py-4">Type</th><th className="px-5 py-4">Date</th><th className="px-5 py-4">Media</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Updated</th><th className="px-5 py-4 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-[#edf3ef]">{awards.map((award) => (
              <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={award.id}>
                <td className="px-5 py-4"><div className="font-semibold text-[#0f3d2e]">{award.title}</div><div className="mt-1 text-xs text-[#607268]">{award.issuer ?? award.slug ?? 'No issuer'}</div></td>
                <td className="px-5 py-4 text-[#42544b]">{award.awardType}<div className="mt-1 text-xs text-[#607268]">Sort {award.sortOrder}</div></td>
                <td className="px-5 py-4 text-[#42544b]">{award.year ?? formatDate(award.awardDate)}</td>
                <td className="px-5 py-4 text-[#42544b]">{award.media?.displayName ?? award.media?.fileName ?? 'No image'}{award.document ? <div className="mt-1 text-xs text-[#607268]">Doc: {award.document.displayName ?? award.document.fileName}</div> : null}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(award.status)}`}>{statusLabel(award.status)}</span></td>
                <td className="px-5 py-4 text-[#42544b]"><div>{formatDate(award.updatedAt)}</div><div className="mt-1 text-xs text-[#607268]">{award.updatedBy?.name ?? 'System'}</div></td>
                <td className="px-5 py-4"><div className="flex justify-end gap-2"><Link className="rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" href={`/admin/awards/${award.id}/edit`}>Edit</Link>{canPublish && award.status !== ContentStatus.PUBLISHED ? <form action={`/api/admin/awards/${award.id}/status`} method="POST"><input name="intent" type="hidden" value="publish" /><button className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" type="submit"><CheckCircle2 className="h-3.5 w-3.5" />Publish</button></form> : null}{canPublish && award.status === ContentStatus.PUBLISHED ? <form action={`/api/admin/awards/${award.id}/status`} method="POST"><input name="intent" type="hidden" value="unpublish" /><button className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" type="submit"><EyeOff className="h-3.5 w-3.5" />Unpublish</button></form> : null}{canArchive && award.status !== ContentStatus.ARCHIVED ? <form action={`/api/admin/awards/${award.id}/status`} method="POST"><input name="intent" type="hidden" value="archive" /><button className="inline-flex items-center gap-1 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f]" type="submit"><Archive className="h-3.5 w-3.5" />Archive</button></form> : null}</div></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </AdminCard>
    </div>
  );
}
