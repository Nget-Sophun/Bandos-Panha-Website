import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { AwardForm } from '../AwardForm';

export const metadata: Metadata = { title: 'Create Award' };

type NewAwardPageProps = { searchParams?: Promise<{ error?: string }> };

export default async function NewAwardPage({ searchParams }: NewAwardPageProps) {
  const params = (await searchParams) ?? {};
  const media = await prisma.media.findMany({ orderBy: [{ createdAt: 'desc' }], take: 100 });

  return (
    <div className="space-y-6">
      <AdminPageHeader description="Create an award or certification record with optional image and document." title="Create Award" />
      <AdminLanguageTabs
        english={<AwardForm action="/api/admin/awards" error={params.error} media={media} />}
        khmer={<AdminKhmerTranslationForm entries={[]} returnTo="/admin/awards/new" />}
      />
    </div>
  );
}
