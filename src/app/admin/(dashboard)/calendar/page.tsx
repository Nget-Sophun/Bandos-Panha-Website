import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, CalendarDays, CheckCircle2, EyeOff, Plus, Search } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { calendarStatusLabel } from '@/lib/calendar';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Calendar',
};

type AdminCalendarPageProps = {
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

function formatDate(value: Date | null) {
  return value
    ? new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
      }).format(value)
    : 'Not set';
}

function formatDateRange(startDate: Date, endDate: Date | null) {
  if (!endDate || startDate.getTime() === endDate.getTime()) {
    return formatDate(startDate);
  }

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

function optionLabel(value: string | null) {
  return value
    ? value
        .split('_')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
    : 'Not set';
}

export default async function AdminCalendarPage({ searchParams }: AdminCalendarPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canCreate = hasPermission(admin, permissionKeys.contentCreate);
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);

  const events = await prisma.calendarEvent.findMany({
    include: {
      updatedBy: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [{ startDate: 'asc' }, { updatedAt: 'desc' }],
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        actions={
          canCreate ? (
            <Link
              className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#073f28]"
              href="/admin/calendar/new"
            >
              <Plus aria-hidden className="h-4 w-4" />
              New Event
            </Link>
          ) : null
        }
        description="Create, edit, publish, unpublish, and archive school calendar events for the public calendar."
        title="Calendar"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      <AdminCard className="overflow-hidden">
        {events.length === 0 ? (
          <div className="p-5">
            <EmptyState
              description="Create the first academic date, holiday, deadline, or school event. It can remain a draft until it is ready."
              icon={Search}
              title="No calendar events yet"
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]">
                <tr>
                  <th className="px-5 py-4">Event</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Audience</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Updated</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3ef]">
                {events.map((event) => (
                  <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={event.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e6f0ea] text-[#00502e]">
                          <CalendarDays aria-hidden className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="font-semibold text-[#0f3d2e]">{event.title}</div>
                          <div className="mt-1 text-xs text-[#607268]">/{event.slug}</div>
                          {event.location ? (
                            <div className="mt-2 text-xs text-[#607268]">{event.location}</div>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">{formatDateRange(event.startDate, event.endDate)}</td>
                    <td className="px-5 py-4 text-[#42544b]">{optionLabel(event.category)}</td>
                    <td className="px-5 py-4 text-[#42544b]">{optionLabel(event.audience)}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(event.status)}`}>
                        {calendarStatusLabel(event.status)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">
                      <div>{formatDate(event.updatedAt)}</div>
                      <div className="mt-1 text-xs text-[#607268]">{event.updatedBy?.name ?? 'System'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          className="rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                          href={`/admin/calendar/${event.id}/edit`}
                        >
                          Edit
                        </Link>
                        {canPublish && event.status !== ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/calendar/${event.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="publish" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                              type="submit"
                            >
                              <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
                              Publish
                            </button>
                          </form>
                        ) : null}
                        {canPublish && event.status === ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/calendar/${event.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="unpublish" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                              type="submit"
                            >
                              <EyeOff aria-hidden className="h-3.5 w-3.5" />
                              Unpublish
                            </button>
                          </form>
                        ) : null}
                        {canArchive && event.status !== ContentStatus.ARCHIVED ? (
                          <form action={`/api/admin/calendar/${event.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="archive" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f] transition hover:border-[#8a2f2f]"
                              type="submit"
                            >
                              <Archive aria-hidden className="h-3.5 w-3.5" />
                              Archive
                            </button>
                          </form>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>
    </div>
  );
}
