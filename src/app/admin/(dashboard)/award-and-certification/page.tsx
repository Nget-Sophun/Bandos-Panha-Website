import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { getAwardCertificationPageConfig } from '@/lib/about-content';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { AwardCertificationPageForm } from './AwardCertificationPageForm';

export const metadata: Metadata = {
  title: 'Award & Certification Page',
};

export const dynamic = 'force-dynamic';

type AwardCertificationAdminPageProps = {
  searchParams?: Promise<{
    error?: string;
    saved?: string;
  }>;
};

export default async function AwardCertificationAdminPage({ searchParams }: AwardCertificationAdminPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canUpdate = hasPermission(admin, permissionKeys.contentUpdate);
  const [awards, pageConfig, media] = await Promise.all([
    prisma.award.findMany({
      orderBy: [{ sortOrder: 'asc' }, { awardDate: 'desc' }, { title: 'asc' }],
      select: {
        id: true,
        title: true,
        awardType: true,
        issuer: true,
        status: true,
        sortOrder: true,
      },
    }),
    getAwardCertificationPageConfig(),
    prisma.media.findMany({
      orderBy: [{ updatedAt: 'desc' }],
      select: {
        id: true,
        displayName: true,
        fileName: true,
        url: true,
        status: true,
        mimeType: true,
        role: true,
      },
      take: 60,
    }),
  ]);
  const translationEntries = await collectAdminTranslationEntries('Award and Certification page', {
    config: pageConfig.config,
    awards,
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Manage the public Award & Certification page content, imagery, milestones, CTA, and featured recognitions."
        title="Award & Certification Page"
      />
      <AdminLanguageTabs
        english={(
          <AwardCertificationPageForm
            awards={awards}
            canUpdate={canUpdate}
            config={pageConfig.config}
            error={params.error}
            media={media}
            saved={params.saved}
          />
        )}
        khmer={(
          <AdminKhmerTranslationForm
            canUpdate={canUpdate}
            entries={translationEntries}
            returnTo="/admin/award-and-certification"
          />
        )}
      />
    </div>
  );
}
