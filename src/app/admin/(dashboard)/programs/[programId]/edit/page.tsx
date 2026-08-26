import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { managedProgramSlugs } from '@/lib/programs';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { ProgramForm } from '../../ProgramForm';

export const metadata: Metadata = {
  title: 'Edit Program',
};

type EditProgramPageProps = {
  params: Promise<{
    programId: string;
  }>;
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function EditProgramPage({ params, searchParams }: EditProgramPageProps) {
  const { programId } = await params;
  const query = (await searchParams) ?? {};
  const [program, campuses, media] = await Promise.all([
    prisma.program.findUnique({
      where: { id: programId },
      include: {
        campuses: true,
        sections: true,
      },
    }),
    prisma.campus.findMany({
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    }),
    prisma.media.findMany({
      orderBy: [{ updatedAt: 'desc' }],
      take: 150,
    }),
  ]);

  if (!program || !managedProgramSlugs.includes(program.slug as (typeof managedProgramSlugs)[number])) {
    notFound();
  }
  const translationEntries = await collectAdminTranslationEntries('Program', program);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Update the long-form program screen: overview media, learning areas, levels, milestones, approach, benefits, gallery, brochure, CTA, and related campuses."
        title={`Edit ${program.name}`}
      />
      <AdminLanguageTabs
        english={(
          <ProgramForm
            action={`/api/admin/programs/${program.id}`}
            campuses={campuses}
            error={query.error}
            media={media}
            program={program}
          />
        )}
        khmer={<AdminKhmerTranslationForm entries={translationEntries} returnTo={`/admin/programs/${program.id}/edit`} />}
      />
    </div>
  );
}
