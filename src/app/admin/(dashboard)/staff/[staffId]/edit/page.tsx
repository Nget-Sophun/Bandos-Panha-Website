import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { StaffForm } from '../../StaffForm';

export const metadata: Metadata = { title: 'Edit Staff Profile' };

type EditStaffPageProps = {
  params: Promise<{ staffId: string }>;
  searchParams?: Promise<{ error?: string }>;
};

export default async function EditStaffPage({ params, searchParams }: EditStaffPageProps) {
  const { staffId } = await params;
  const query = (await searchParams) ?? {};
  const [profile, media, campuses, programs] = await Promise.all([
    prisma.staffProfile.findUnique({ where: { id: staffId } }),
    prisma.media.findMany({ orderBy: [{ createdAt: 'desc' }], take: 100 }),
    prisma.campus.findMany({ orderBy: [{ name: 'asc' }] }),
    prisma.program.findMany({ orderBy: [{ name: 'asc' }] }),
  ]);

  if (!profile) notFound();
  const translationEntries = await collectAdminTranslationEntries('Staff profile', profile);

  return (
    <div className="space-y-6">
      <AdminPageHeader description="Edit profile details, sorting, photo, contact visibility, and publish state." title={`Edit ${profile.name}`} />
      <AdminLanguageTabs
        english={<StaffForm action={`/api/admin/staff/${profile.id}`} campuses={campuses} error={query.error} media={media} profile={profile} programs={programs} />}
        khmer={<AdminKhmerTranslationForm entries={translationEntries} returnTo={`/admin/staff/${profile.id}/edit`} />}
      />
    </div>
  );
}
