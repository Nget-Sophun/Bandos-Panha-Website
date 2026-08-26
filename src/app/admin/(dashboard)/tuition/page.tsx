import type { Metadata } from 'next';
import { Archive, CheckCircle2, EyeOff } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { tuitionStatusLabel } from '@/lib/tuition';
import { TuitionForm } from './TuitionForm';

export const metadata: Metadata = {
  title: 'Admin Tuition',
};

export const dynamic = 'force-dynamic';

type AdminTuitionPageProps = {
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

function defaultAcademicYear() {
  const year = new Date().getFullYear();
  return `${year}-${year + 1}`;
}

export default async function AdminTuitionPage({ searchParams }: AdminTuitionPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);

  const existing = await prisma.tuitionVersion.findFirst({
    orderBy: [{ effectiveDate: 'desc' }, { createdAt: 'desc' }],
    include: {
      feeRows: true,
      incidentalFees: true,
    },
  });
  const tuition =
    existing ??
    (await prisma.tuitionVersion.create({
      data: {
        academicYear: defaultAcademicYear(),
        title: 'Tuition & Fees',
        intro: {
          text: 'Transparent and structured fee guidance for our multi-campus school network, ensuring clarity for your child\'s academic journey.',
        },
        paymentTerms: {
          items: [
            'Annual | Paid in full before August 15th | 5% Discount | Recommended for maximum savings',
            'Semi-Annual | Two equal installments | Aug 15th + Jan 15th | 2% processing fee applies',
            'Quarterly | Four equal installments | Aug + Nov + Jan + Apr | 5% processing fee applies',
          ],
        },
        policyNotes: {
          items: [
            'Late Payments | A surcharge may be applied to fees paid after the specified due dates.',
            'Refund Policy | Withdrawal and refund requests are reviewed according to the published academic term policy.',
            'Sibling Discounts | Families with multiple enrolled children may qualify for sibling discount consideration.',
            'Enrollment Deposits | Seats are secured after the enrollment deposit is received and confirmed by finance.',
          ],
        },
        estimatorRules: {
          overview: {
            label: 'Commitment to Excellence',
            title: 'Investing in a Global Future',
            body: 'At Bandos Panha International Academy, we believe that education is the most significant investment a family can make. Our tuition structure is designed to reflect the high caliber of our programs, resources, and student support.\n\nWe are committed to maintaining a transparent pricing model so families can plan their children\'s educational path with confidence and ease.',
          },
          estimator: {
            note: 'Estimated annual tuition excludes uniforms and transport.',
          },
          faqs: [
            {
              question: 'Are there scholarships available for high-achieving students?',
              answer: 'Scholarship availability is reviewed by the school each academic year. Please contact finance for current criteria and deadlines.',
            },
            {
              question: 'Does the tuition include school lunch and transportation?',
              answer: 'School lunch and transportation are optional services and are billed separately from core tuition fees.',
            },
            {
              question: 'Can I pay tuition monthly?',
              answer: 'Standard payment plans are annual, semi-annual, and quarterly. Monthly payment options may be available through specific finance arrangements.',
            },
          ],
        },
        effectiveDate: new Date(`${new Date().getFullYear()}-01-01T00:00:00.000Z`),
        status: ContentStatus.DRAFT,
        createdById: admin.id,
        updatedById: admin.id,
        feeRows: {
          create: [
            ['Khmer Program: Preschool', '1250', false],
            ['Khmer Program: Primary', '1850', false],
            ['Khmer Program: Secondary', '2450', false],
            ['English Program: Preschool', '2800', true],
            ['English Program: Primary', '4200', true],
            ['English Program: Secondary', '5500', true],
            ['Chinese Program: Preschool', '2200', false],
            ['Chinese Program: Primary', '3400', false],
            ['Chinese Program: Secondary', '4600', false],
          ].map(([levelName, amount, isPopular], index) => ({
            levelName: String(levelName),
            amount: String(amount),
            currency: 'USD',
            billingPeriod: 'year',
            isPopular: Boolean(isPopular),
            sortOrder: index + 1,
          })),
        },
        incidentalFees: {
          create: [
            ['School Uniforms', 'Full academic and PE kit', '150', 'year', true],
            ['Health Insurance', 'Mandatory campus coverage', '85', 'year', true],
            ['Learning Materials', 'Textbooks and digital licenses', '200', 'year', true],
            ['Enrollment Fee', 'One-time non-refundable deposit', '500', 'one-time', true],
          ].map(([title, description, amount, frequency, isRequired], index) => ({
            title: String(title),
            description: String(description),
            amount: String(amount),
            currency: 'USD',
            frequency: String(frequency),
            isRequired: Boolean(isRequired),
            sortOrder: index + 1,
          })),
        },
      },
      include: {
        feeRows: true,
        incidentalFees: true,
      },
    }));
  const media = await prisma.media.findMany({
    orderBy: [{ createdAt: 'desc' }],
    take: 100,
  });
  const translationEntries = await collectAdminTranslationEntries('Tuition page', tuition);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        actions={
          <>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadgeClassName(tuition.status)}`}>
              {tuitionStatusLabel(tuition.status)}
            </span>
            {canPublish && tuition.status !== ContentStatus.PUBLISHED ? (
              <form action={`/api/admin/tuition/${tuition.id}/status`} method="POST">
                <input name="intent" type="hidden" value="publish" />
                <button className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e]" type="submit">
                  <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
                  Publish
                </button>
              </form>
            ) : null}
            {canPublish && tuition.status === ContentStatus.PUBLISHED ? (
              <form action={`/api/admin/tuition/${tuition.id}/status`} method="POST">
                <input name="intent" type="hidden" value="unpublish" />
                <button className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e]" type="submit">
                  <EyeOff aria-hidden className="h-3.5 w-3.5" />
                  Unpublish
                </button>
              </form>
            ) : null}
            {canArchive && tuition.status !== ContentStatus.ARCHIVED ? (
              <form action={`/api/admin/tuition/${tuition.id}/status`} method="POST">
                <input name="intent" type="hidden" value="archive" />
                <button className="inline-flex items-center gap-2 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f] transition hover:border-[#8a2f2f]" type="submit">
                  <Archive aria-hidden className="h-3.5 w-3.5" />
                  Archive
                </button>
              </form>
            ) : null}
          </>
        }
        description="Manage tuition page content, fee tables, additional fees, payment terms, effective date, downloadable fee document, and publish state."
        title="Tuition"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      <AdminLanguageTabs
        english={(
          <AdminCard className="p-5">
            <TuitionForm
              action={`/api/admin/tuition/${tuition.id}`}
              error={params.error}
              media={media}
              tuition={tuition}
            />
          </AdminCard>
        )}
        khmer={(
          <AdminKhmerTranslationForm
            entries={translationEntries}
            returnTo="/admin/tuition"
          />
        )}
        />
    </div>
  );
}
