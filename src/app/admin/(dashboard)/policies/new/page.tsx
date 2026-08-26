import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { PolicyForm } from '../PolicyForm';

export const metadata: Metadata = { title: 'Create Policy' };

type NewPolicyPageProps = { searchParams?: Promise<{ error?: string }> };

export default async function NewPolicyPage({ searchParams }: NewPolicyPageProps) {
  const params = (await searchParams) ?? {};
  const media = await prisma.media.findMany({ orderBy: [{ createdAt: 'desc' }], take: 100 });

  return (
    <div className="space-y-6">
      <AdminPageHeader description="Create a policy record with title, slug, document, summary, and body content." title="Create Policy" />
      <AdminLanguageTabs
        english={<PolicyForm action="/api/admin/policies" error={params.error} media={media} />}
        khmer={<AdminKhmerTranslationForm entries={[]} returnTo="/admin/policies/new" />}
      />
    </div>
  );
}
