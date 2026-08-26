import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { StaffForm } from '../StaffForm';

export const metadata: Metadata = { title: 'Create Staff Profile' };

type NewStaffPageProps = { searchParams?: Promise<{ error?: string }> };

export default async function NewStaffPage({ searchParams }: NewStaffPageProps) {
  const params = (await searchParams) ?? {};
  const [media, campuses, programs] = await Promise.all([
    prisma.media.findMany({ orderBy: [{ createdAt: 'desc' }], take: 100 }),
    prisma.campus.findMany({ orderBy: [{ name: 'asc' }] }),
    prisma.program.findMany({ orderBy: [{ name: 'asc' }] }),
  ]);

  return (
    <div className="space-y-6">
      <AdminPageHeader description="Create a staff profile and save it as a draft until it is ready for publishing." title="Create Staff Profile" />
      <AdminLanguageTabs
        english={<StaffForm action="/api/admin/staff" campuses={campuses} error={params.error} media={media} programs={programs} />}
        khmer={<AdminKhmerTranslationForm entries={[]} returnTo="/admin/staff/new" />}
      />
    </div>
  );
}
