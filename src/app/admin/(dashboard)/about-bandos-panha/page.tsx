import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { getAboutBandosPanhaContent } from '@/lib/about-content';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { AboutBandosPanhaForm } from './AboutBandosPanhaForm';

export const metadata: Metadata = {
  title: 'Admin About Bandos Panha',
};

export const dynamic = 'force-dynamic';

type AdminAboutBandosPanhaPageProps = {
  searchParams?: Promise<{
    error?: string;
    saved?: string;
  }>;
};

export default async function AdminAboutBandosPanhaPage({ searchParams }: AdminAboutBandosPanhaPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canUpdate = hasPermission(admin, permissionKeys.contentUpdate);
  const [content, media] = await Promise.all([
    getAboutBandosPanhaContent(),
    prisma.media.findMany({
      where: {
        mimeType: {
          startsWith: 'image/',
        },
      },
      orderBy: [{ createdAt: 'desc' }],
      take: 120,
      select: {
        id: true,
        displayName: true,
        fileName: true,
        url: true,
        status: true,
        mimeType: true,
        role: true,
      },
    }),
  ]);
  const translationEntries = await collectAdminTranslationEntries('About Bandos Panha page', content);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Manage every editable section on the public About Bandos Panha page: hero, overview, stats, vision, mission, values, philosophy, curriculum paths, trust cards, timeline, and images."
        title="About Bandos Panha"
      />
      <AdminLanguageTabs
        english={(
          <AboutBandosPanhaForm
            canUpdate={canUpdate}
            content={content}
            error={params.error}
            media={media}
            saved={params.saved}
          />
        )}
        khmer={(
          <AdminKhmerTranslationForm
            canUpdate={canUpdate}
            entries={translationEntries}
            returnTo="/admin/about-bandos-panha"
          />
        )}
      />
    </div>
  );
}
