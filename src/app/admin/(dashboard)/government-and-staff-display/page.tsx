import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { getGovernmentStaffDisplayConfig } from '@/lib/about-content';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { GovernmentStaffDisplayForm } from './GovernmentStaffDisplayForm';

export const metadata: Metadata = {
  title: 'Government And Staff Display',
};

export const dynamic = 'force-dynamic';

type GovernmentStaffDisplayPageProps = {
  searchParams?: Promise<{
    error?: string;
    saved?: string;
  }>;
};

export default async function GovernmentStaffDisplayPage({ searchParams }: GovernmentStaffDisplayPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canUpdate = hasPermission(admin, permissionKeys.contentUpdate);
  const [staff, display, media] = await Promise.all([
    prisma.staffProfile.findMany({
      include: {
        photo: {
          select: {
            displayName: true,
            fileName: true,
          },
        },
      },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    }),
    getGovernmentStaffDisplayConfig(),
    prisma.media.findMany({
      orderBy: [{ createdAt: 'desc' }],
      take: 100,
    }),
  ]);
  const translationEntries = await collectAdminTranslationEntries('Government and Staff display', {
    config: display.config,
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Choose which staff profiles appear in the featured staff, department leadership, and teaching staff sections on the public Government & Staff page."
        title="Government & Staff Display"
      />
      <AdminLanguageTabs
        english={(
          <GovernmentStaffDisplayForm
            canUpdate={canUpdate}
            config={display.config}
            error={params.error}
            media={media}
            saved={params.saved}
            staff={staff}
          />
        )}
        khmer={(
          <AdminKhmerTranslationForm
            canUpdate={canUpdate}
            entries={translationEntries}
            returnTo="/admin/government-and-staff-display"
          />
        )}
      />
    </div>
  );
}
