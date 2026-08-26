import type { Metadata } from 'next';
import {
  AlertCircle,
  CalendarDays,
  FileClock,
  GraduationCap,
  Image,
  MapPin,
  Newspaper,
  ShieldCheck,
} from 'lucide-react';

import { ContentStatus, MediaStatus } from '../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { StatCard } from '@/components/admin/StatCard';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
};

async function getDashboardOverview() {
  const [
    newsCount,
    calendarCount,
    campusCount,
    programCount,
    mediaCount,
    reviewCount,
    policyReviewCount,
  ] = await Promise.all([
    prisma.newsArticle.count(),
    prisma.calendarEvent.count(),
    prisma.campus.count(),
    prisma.program.count(),
    prisma.media.count({ where: { status: MediaStatus.APPROVED } }),
    prisma.newsArticle.count({ where: { status: ContentStatus.REVIEW } }),
    prisma.policy.count({ where: { status: ContentStatus.REVIEW } }),
  ]);

  return {
    newsCount,
    calendarCount,
    campusCount,
    programCount,
    mediaCount,
    reviewCount,
    policyReviewCount,
  };
}

export default async function AdminDashboardPage() {
  const overview = await getDashboardOverview();

  const foundations = [
    {
      title: 'Authentication',
      status: 'Active',
      detail: 'Admin login, logout, sessions, and route protection are wired.',
      icon: ShieldCheck,
    },
    {
      title: 'Content Workflow',
      status: 'Planned',
      detail: 'Draft, review, published, and archived states are available in the schema.',
      icon: FileClock,
    },
    {
      title: 'Module CRUD',
      status: 'Next',
      detail: 'Tables, filters, forms, validation, and publish actions are still pending.',
      icon: AlertCircle,
    },
  ];

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Dashboard"
        title="Website Management"
        description="A protected workspace for managing school content. The shell is ready; individual CRUD modules will be added in the next implementation phase."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Newspaper} label="News Records" value={overview.newsCount} detail="Articles and notices" />
        <StatCard icon={CalendarDays} label="Calendar Events" value={overview.calendarCount} detail="Academic dates" />
        <StatCard icon={MapPin} label="Campuses" value={overview.campusCount} detail="Location records" />
        <StatCard icon={GraduationCap} label="Programs" value={overview.programCount} detail="Learning pathways" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <AdminCard className="p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#0f3d2e]">Foundation Status</h2>
              <p className="mt-1 text-sm text-[#607268]">Current backend and admin shell readiness.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {foundations.map((item) => {
              const Icon = item.icon;

              return (
                <div className="rounded-md border border-[#edf3ef] bg-[#f8faf9] p-4" key={item.title}>
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#e6f0ea] text-[#00502e]">
                      <Icon aria-hidden className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-[#0f3d2e]">{item.title}</h3>
                        <span className="rounded-full bg-[#f1e8d0] px-2 py-1 text-xs font-semibold text-[#765f2d]">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-[#607268]">{item.detail}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </AdminCard>

        <AdminCard className="p-5">
          <h2 className="text-lg font-bold text-[#0f3d2e]">Review Queue</h2>
          <p className="mt-1 text-sm text-[#607268]">Seeded records that need editorial confirmation.</p>
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3">
              <span className="text-sm font-semibold text-[#42544b]">News in review</span>
              <span className="text-lg font-bold text-[#0f3d2e]">{overview.reviewCount}</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3">
              <span className="text-sm font-semibold text-[#42544b]">Policies in review</span>
              <span className="text-lg font-bold text-[#0f3d2e]">{overview.policyReviewCount}</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-[#42544b]">
                <Image aria-hidden className="h-4 w-4" />
                Approved media
              </span>
              <span className="text-lg font-bold text-[#0f3d2e]">{overview.mediaCount}</span>
            </div>
          </div>
        </AdminCard>
      </section>
    </div>
  );
}
