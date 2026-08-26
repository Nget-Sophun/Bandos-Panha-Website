import type { Metadata } from 'next';
import { Archive, CheckCircle2, EyeOff } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { admissionFaqEntityType, admissionPageSlug, admissionStatusLabel } from '@/lib/admission';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { AdmissionForm } from './AdmissionForm';

export const metadata: Metadata = {
  title: 'Admin Admission',
};

export const dynamic = 'force-dynamic';

type AdminAdmissionPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

function statusBadgeClassName(status: ContentStatus) {
  switch (status) {
    case ContentStatus.PUBLISHED:
      return 'bg-[#e6f0ea] text-[#00502e]';
    case ContentStatus.REVIEW:
      return 'bg-[#f1e8d0] text-[#765f2d]';
    case ContentStatus.ARCHIVED:
      return 'bg-[#eeeeee] text-[#555555]';
    case ContentStatus.DRAFT:
    default:
      return 'bg-[#edf3ef] text-[#4f6258]';
  }
}

export default async function AdminAdmissionPage({ searchParams }: AdminAdmissionPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);

  const admission = await prisma.admissionPage.upsert({
    where: { slug: admissionPageSlug },
    update: {},
    create: {
      title: 'Admission',
      slug: admissionPageSlug,
      intro: {
        text: 'Draft admission content.',
      },
      status: ContentStatus.DRAFT,
      createdById: admin.id,
      updatedById: admin.id,
    },
    include: {
      steps: true,
      requiredDocuments: true,
    },
  });
  const [faqs, media] = await Promise.all([
    prisma.faq.findMany({
      where: {
        entityType: admissionFaqEntityType,
        entityId: admission.id,
      },
      orderBy: [{ sortOrder: 'asc' }, { question: 'asc' }],
    }),
    prisma.media.findMany({
      orderBy: [{ createdAt: 'desc' }],
      take: 100,
    }),
  ]);
  const translationEntries = await collectAdminTranslationEntries('Admission page', {
    admission,
    faqs,
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        actions={
          <>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadgeClassName(admission.status)}`}>
              {admissionStatusLabel(admission.status)}
            </span>
            {canPublish && admission.status !== ContentStatus.PUBLISHED ? (
              <form action={`/api/admin/admission/${admission.id}/status`} method="POST">
                <input name="intent" type="hidden" value="publish" />
                <button className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e]" type="submit">
                  <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
                  Publish
                </button>
              </form>
            ) : null}
            {canPublish && admission.status === ContentStatus.PUBLISHED ? (
              <form action={`/api/admin/admission/${admission.id}/status`} method="POST">
                <input name="intent" type="hidden" value="unpublish" />
                <button className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e]" type="submit">
                  <EyeOff aria-hidden className="h-3.5 w-3.5" />
                  Unpublish
                </button>
              </form>
            ) : null}
            {canArchive && admission.status !== ContentStatus.ARCHIVED ? (
              <form action={`/api/admin/admission/${admission.id}/status`} method="POST">
                <input name="intent" type="hidden" value="archive" />
                <button className="inline-flex items-center gap-2 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f] transition hover:border-[#8a2f2f]" type="submit">
                  <Archive aria-hidden className="h-3.5 w-3.5" />
                  Archive
                </button>
              </form>
            ) : null}
          </>
        }
        description="Manage the public admission page content, steps, required documents, FAQ, and publish state."
        title="Admission"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      <AdminLanguageTabs
        english={(
          <AdminCard className="p-5">
            <AdmissionForm
              action={`/api/admin/admission/${admission.id}`}
              admission={admission}
              error={params.error}
              faqs={faqs}
              media={media}
            />
          </AdminCard>
        )}
        khmer={(
          <AdminKhmerTranslationForm
            entries={translationEntries}
            returnTo="/admin/admission"
          />
        )}
        />
    </div>
  );
}
