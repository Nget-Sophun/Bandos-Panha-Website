import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { AwardForm } from '../../AwardForm';

export const metadata: Metadata = { title: 'Edit Award' };

type EditAwardPageProps = {
  params: Promise<{ awardId: string }>;
  searchParams?: Promise<{ error?: string }>;
};

export default async function EditAwardPage({ params, searchParams }: EditAwardPageProps) {
  const { awardId } = await params;
  const query = (await searchParams) ?? {};
  const [award, media] = await Promise.all([
    prisma.award.findUnique({ where: { id: awardId } }),
    prisma.media.findMany({ orderBy: [{ createdAt: 'desc' }], take: 100 }),
  ]);

  if (!award) notFound();
  const translationEntries = await collectAdminTranslationEntries('Award', award);

  return (
    <div className="space-y-6">
      <AdminPageHeader description="Edit award details, sorting, image, certificate document, and publish state." title={`Edit ${award.title}`} />
      <AdminLanguageTabs
        english={<AwardForm action={`/api/admin/awards/${award.id}`} award={award} error={query.error} media={media} />}
        khmer={<AdminKhmerTranslationForm entries={translationEntries} returnTo={`/admin/awards/${award.id}/edit`} />}
      />
    </div>
  );
}
