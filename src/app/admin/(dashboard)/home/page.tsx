import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { getHomePageContent } from '@/lib/home-content';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { HomePageForm } from './HomePageForm';

export const metadata: Metadata = {
  title: 'Admin Home Page',
};

export const dynamic = 'force-dynamic';

type AdminHomePageProps = {
  searchParams?: Promise<{
    error?: string;
    saved?: string;
  }>;
};

export default async function AdminHomePage({ searchParams }: AdminHomePageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canUpdate = hasPermission(admin, permissionKeys.contentUpdate);
  const [content, media] = await Promise.all([
    getHomePageContent(),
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
  const translationEntries = await collectAdminTranslationEntries('Home page', content);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Manage editable homepage content: hero media, intro copy, stats, section labels, trust cards, partner logos, and gallery images. Programs, campuses, and news are still managed in their own admin modules."
        title="Home Page"
      />
      <AdminLanguageTabs
        english={(
          <HomePageForm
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
            returnTo="/admin/home"
          />
        )}
      />
    </div>
  );
}
