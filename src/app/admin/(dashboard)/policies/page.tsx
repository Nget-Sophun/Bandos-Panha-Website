import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, CheckCircle2, ExternalLink, EyeOff, Plus, Search } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { getPoliciesPageConfig, policyTypeLabel, statusBadgeClassName, statusLabel } from '@/lib/about-content';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { OfficialDocumentationForm } from './OfficialDocumentationForm';
import { PoliciesPageForm } from './PoliciesPageForm';

export const metadata: Metadata = {
  title: 'Admin Policies',
};

export const dynamic = 'force-dynamic';

type AdminPoliciesPageProps = { searchParams?: Promise<{ docSaved?: string; error?: string; pageError?: string; pageSaved?: string }> };

function formatDate(value: Date | null) {
  return value ? new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(value) : 'Not set';
}

export default async function AdminPoliciesPage({ searchParams }: AdminPoliciesPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canCreate = hasPermission(admin, permissionKeys.contentCreate);
  const canUpdate = hasPermission(admin, permissionKeys.contentUpdate);
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);
  const [policies, pageConfig, media] = await Promise.all([
    prisma.policy.findMany({
      include: { document: true, updatedBy: { select: { name: true } } },
      orderBy: [{ sortOrder: 'asc' }, { effectiveDate: 'desc' }, { title: 'asc' }],
    }),
    getPoliciesPageConfig(),
    prisma.media.findMany({
      orderBy: [{ updatedAt: 'desc' }],
      select: {
        id: true,
        displayName: true,
        fileName: true,
        url: true,
        status: true,
        mimeType: true,
        role: true,
      },
      take: 60,
    }),
  ]);
  const translationEntries = await collectAdminTranslationEntries('Policies page', {
    config: pageConfig.config,
    policies,
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        actions={(
          <div className="flex flex-wrap gap-2">
            <Link className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" href="/about/policies-and-terms" target="_blank">
              <ExternalLink className="h-4 w-4" /> Preview Page
            </Link>
            {canCreate ? <Link className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white" href="/admin/policies/new"><Plus className="h-4 w-4" /> New Policy</Link> : null}
          </div>
        )}
        description="Manage the Policies & Terms of Condition page content, official documentation, and publishing."
        title="Policies & Terms"
      />
      <AdminLanguageTabs
        english={(
          <PoliciesPageForm
            canUpdate={canUpdate}
            config={pageConfig.config}
            error={params.pageError}
            media={media}
            policies={policies}
            saved={params.pageSaved}
          />
        )}
        khmer={(
          <AdminKhmerTranslationForm
            canUpdate={canUpdate}
            entries={translationEntries}
            returnTo="/admin/policies"
          />
        )}
      />
      <AdminCard className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[#d9e5de] bg-white px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0f3d2e]">Policy Records</h2>
            <p className="mt-1 text-sm text-[#607268]">Manage policy articles, attached documents, and publishing state.</p>
          </div>
          {canCreate ? <OfficialDocumentationForm error={params.error} media={media} saved={params.docSaved} /> : null}
        </div>
        {policies.length === 0 ? <div className="p-5"><EmptyState description="Create the first policy or terms record." icon={Search} title="No policies yet" /></div> : (
          <div className="overflow-x-auto"><table className="w-full min-w-[980px] border-collapse text-left text-sm">
            <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]"><tr><th className="px-5 py-4">Policy</th><th className="px-5 py-4">Type</th><th className="px-5 py-4">Effective</th><th className="px-5 py-4">Document</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Updated</th><th className="px-5 py-4 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-[#edf3ef]">{policies.map((policy) => (
              <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={policy.id}>
                <td className="px-5 py-4"><div className="font-semibold text-[#0f3d2e]">{policy.title}</div><div className="mt-1 text-xs text-[#607268]">/{policy.slug}</div></td>
                <td className="px-5 py-4 text-[#42544b]">{policyTypeLabel(policy.policyType)}<div className="mt-1 text-xs text-[#607268]">Sort {policy.sortOrder}</div></td>
                <td className="px-5 py-4 text-[#42544b]">{formatDate(policy.effectiveDate)}{policy.versionLabel ? <div className="mt-1 text-xs text-[#607268]">{policy.versionLabel}</div> : null}</td>
                <td className="px-5 py-4 text-[#42544b]">{policy.document?.displayName ?? policy.document?.fileName ?? 'No document'}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(policy.status)}`}>{statusLabel(policy.status)}</span></td>
                <td className="px-5 py-4 text-[#42544b]"><div>{formatDate(policy.updatedAt)}</div><div className="mt-1 text-xs text-[#607268]">{policy.updatedBy?.name ?? 'System'}</div></td>
                <td className="px-5 py-4"><div className="flex justify-end gap-2"><Link className="rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" href={`/admin/policies/${policy.id}/edit`}>Edit</Link>{canPublish && policy.status !== ContentStatus.PUBLISHED ? <form action={`/api/admin/policies/${policy.id}/status`} method="POST"><input name="intent" type="hidden" value="publish" /><button className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" type="submit"><CheckCircle2 className="h-3.5 w-3.5" />Publish</button></form> : null}{canPublish && policy.status === ContentStatus.PUBLISHED ? <form action={`/api/admin/policies/${policy.id}/status`} method="POST"><input name="intent" type="hidden" value="unpublish" /><button className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e]" type="submit"><EyeOff className="h-3.5 w-3.5" />Unpublish</button></form> : null}{canArchive && policy.status !== ContentStatus.ARCHIVED ? <form action={`/api/admin/policies/${policy.id}/status`} method="POST"><input name="intent" type="hidden" value="archive" /><button className="inline-flex items-center gap-1 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f]" type="submit"><Archive className="h-3.5 w-3.5" />Archive</button></form> : null}</div></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </AdminCard>
    </div>
  );
}
