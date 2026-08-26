import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { CampusForm } from '../../CampusForm';

export const metadata: Metadata = {
  title: 'Edit Campus',
};

type EditCampusPageProps = {
  params: Promise<{
    campusId: string;
  }>;
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function EditCampusPage({ params, searchParams }: EditCampusPageProps) {
  const { campusId } = await params;
  const query = (await searchParams) ?? {};
  const [campus, media, programs] = await Promise.all([
    prisma.campus.findUnique({
      where: { id: campusId },
      include: {
        programs: true,
        media: true,
      },
    }),
    prisma.media.findMany({
      orderBy: [{ updatedAt: 'desc' }],
      take: 150,
    }),
    prisma.program.findMany({
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    }),
  ]);

  if (!campus) {
    notFound();
  }
  const translationEntries = await collectAdminTranslationEntries('Campus', campus);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Update campus information, address and contact fields, available programs, featured image, gallery, and publishing status."
        title="Edit Campus"
      />
      <AdminLanguageTabs
        english={(
          <CampusForm
            action={`/api/admin/campuses/${campus.id}`}
            campus={campus}
            error={query.error}
            media={media}
            programs={programs}
          />
        )}
        khmer={<AdminKhmerTranslationForm entries={translationEntries} returnTo={`/admin/campuses/${campus.id}/edit`} />}
      />
    </div>
  );
}
