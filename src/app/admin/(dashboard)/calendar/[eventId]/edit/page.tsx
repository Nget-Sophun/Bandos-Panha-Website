import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { collectAdminTranslationEntries } from '@/lib/i18n/public-language-settings';
import { CalendarEventForm } from '../../CalendarEventForm';

export const metadata: Metadata = {
  title: 'Edit Calendar Event',
};

type EditCalendarPageProps = {
  params: Promise<{
    eventId: string;
  }>;
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function EditCalendarPage({ params, searchParams }: EditCalendarPageProps) {
  const { eventId } = await params;
  const query = (await searchParams) ?? {};
  const event = await prisma.calendarEvent.findUnique({
    where: { id: eventId },
  });

  if (!event) {
    notFound();
  }
  const translationEntries = await collectAdminTranslationEntries('Calendar event', event);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Update schedule details, category, audience, draft state, and publishing status for this calendar event."
        title="Edit Calendar Event"
      />
      <AdminLanguageTabs
        english={<CalendarEventForm action={`/api/admin/calendar/${event.id}`} error={query.error} event={event} />}
        khmer={<AdminKhmerTranslationForm entries={translationEntries} returnTo={`/admin/calendar/${event.id}/edit`} />}
      />
    </div>
  );
}
