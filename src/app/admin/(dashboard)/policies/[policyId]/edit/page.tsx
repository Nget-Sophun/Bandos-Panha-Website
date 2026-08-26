import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { PolicyForm } from '../../PolicyForm';

export const metadata: Metadata = { title: 'Edit Policy' };

type EditPolicyPageProps = {
  params: Promise<{ policyId: string }>;
  searchParams?: Promise<{ error?: string }>;
};

export default async function EditPolicyPage({ params, searchParams }: EditPolicyPageProps) {
  const { policyId } = await params;
  const query = (await searchParams) ?? {};
  const [policy, media] = await Promise.all([
    prisma.policy.findUnique({ where: { id: policyId } }),
    prisma.media.findMany({ orderBy: [{ createdAt: 'desc' }], take: 100 }),
  ]);

  if (!policy) notFound();
  const translationEntries = await collectAdminTranslationEntries('Policy', policy);

  return (
    <div className="space-y-6">
      <AdminPageHeader description="Edit policy title, slug, document, summary, and body content." title={`Edit ${policy.title}`} />
      <AdminLanguageTabs
        english={<PolicyForm action={`/api/admin/policies/${policy.id}`} error={query.error} media={media} policy={policy} />}
        khmer={<AdminKhmerTranslationForm entries={translationEntries} returnTo={`/admin/policies/${policy.id}/edit`} />}
      />
    </div>
  );
}
