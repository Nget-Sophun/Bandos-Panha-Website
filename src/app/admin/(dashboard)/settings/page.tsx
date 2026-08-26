import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Save } from 'lucide-react';

import { MediaStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { siteSettingDefinitions, siteSettingGroups } from '@/lib/settings';

export const metadata: Metadata = {
  title: 'Admin Settings',
};

type AdminSettingsPageProps = {
  searchParams?: Promise<{
    error?: string;
    saved?: string;
  }>;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

export default async function AdminSettingsPage({ searchParams }: AdminSettingsPageProps) {
  const admin = await requireAdminUser();

  if (!hasPermission(admin, permissionKeys.settingsUpdate)) {
    redirect('/admin');
  }

  const params = (await searchParams) ?? {};
  const settings = await prisma.siteSetting.findMany({
    where: {
      key: {
        in: siteSettingDefinitions.map((definition) => definition.key),
      },
    },
  });
  const settingValues = new Map(settings.map((setting) => [setting.key, setting.valueString ?? '']));
  const settingMediaValues = new Map(settings.map((setting) => [setting.key, setting.mediaId ?? '']));
  const seoCoverImageId = settingMediaValues.get('seo.cover_image') ?? '';
  const media = await prisma.media.findMany({
    where: seoCoverImageId
      ? {
          OR: [
            {
              mimeType: {
                startsWith: 'image/',
              },
              status: MediaStatus.APPROVED,
            },
            {
              id: seoCoverImageId,
            },
          ],
        }
      : {
          mimeType: {
            startsWith: 'image/',
          },
          status: MediaStatus.APPROVED,
        },
    orderBy: [{ updatedAt: 'desc' }],
    take: 100,
  });
  const translationEntries = await collectAdminTranslationEntries(
    'Site settings',
    siteSettingDefinitions.map((definition) => ({
      label: definition.label,
      value: settingValues.get(definition.key),
    })),
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Manage public school identity, contact channels, map links, social profiles, and the default SEO text used across the site."
        title="Site Settings"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      {params.saved ? (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Settings saved.
        </div>
      ) : null}

      <AdminLanguageTabs
        english={(
          <form action="/api/admin/settings" className="space-y-5" method="POST">
            {siteSettingGroups.map((group) => {
              const definitions = siteSettingDefinitions.filter((definition) => definition.group === group.key);

              return (
                <AdminCard className="p-5" key={group.key}>
                  <h2 className="text-base font-bold text-[#0f3d2e]">{group.title}</h2>
                  <div className="mt-5 grid gap-5 lg:grid-cols-2">
                    {definitions.map((definition) => (
                      <div className={`space-y-2 ${definition.inputType === 'textarea' || definition.inputType === 'media' ? 'lg:col-span-2' : ''}`} key={definition.key}>
                        {definition.inputType === 'media' ? (
                          <MediaPicker
                            helperText="Used as the social sharing cover image for the website when no page-specific image is set."
                            initialMedia={media}
                            label={definition.label}
                            name={definition.key}
                            value={settingMediaValues.get(definition.key) ?? ''}
                          />
                        ) : (
                          <>
                            <label className={labelClassName()} htmlFor={definition.key}>
                              {definition.label}
                            </label>
                            {definition.inputType === 'textarea' ? (
                              <textarea
                                className={`${fieldClassName()} min-h-28`}
                                defaultValue={settingValues.get(definition.key) ?? ''}
                                id={definition.key}
                                maxLength={300}
                                name={definition.key}
                                placeholder={definition.placeholder}
                              />
                            ) : (
                              <input
                                className={fieldClassName()}
                                defaultValue={settingValues.get(definition.key) ?? ''}
                                id={definition.key}
                                maxLength={definition.inputType === 'url' ? 500 : 180}
                                name={definition.key}
                                placeholder={definition.placeholder}
                                type={definition.inputType}
                              />
                            )}
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </AdminCard>
              );
            })}

            <div className="sticky bottom-0 flex justify-end border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur">
              <button className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e]" type="submit">
                <Save className="h-4 w-4" />
                Save Settings
              </button>
            </div>
          </form>
        )}
        khmer={(
          <AdminKhmerTranslationForm
            entries={translationEntries}
            returnTo="/admin/settings"
          />
        )}
      />
    </div>
  );
}
