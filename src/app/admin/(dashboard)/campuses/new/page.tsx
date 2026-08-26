import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { CampusForm } from '../CampusForm';

export const metadata: Metadata = {
  title: 'Create Campus',
};

type NewCampusPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function NewCampusPage({ searchParams }: NewCampusPageProps) {
  const params = (await searchParams) ?? {};
  const [media, programs] = await Promise.all([
    prisma.media.findMany({
      orderBy: [{ updatedAt: 'desc' }],
      take: 150,
    }),
    prisma.program.findMany({
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    }),
  ]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Create a campus location and connect contact details, programs, featured image, and gallery media."
        title="Create Campus"
      />
      <AdminLanguageTabs
        english={<CampusForm action="/api/admin/campuses" error={params.error} media={media} programs={programs} />}
        khmer={<AdminKhmerTranslationForm entries={[]} returnTo="/admin/campuses/new" />}
      />
    </div>
  );
}
