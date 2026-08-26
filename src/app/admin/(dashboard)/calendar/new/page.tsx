import type { Metadata } from 'next';

import { AdminKhmerTranslationForm } from '@/components/admin/AdminKhmerTranslationForm';
import { AdminLanguageTabs } from '@/components/admin/AdminLanguageTabs';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { CalendarEventForm } from '../CalendarEventForm';

export const metadata: Metadata = {
  title: 'Create Calendar Event',
};

type NewCalendarPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function NewCalendarPage({ searchParams }: NewCalendarPageProps) {
  const params = (await searchParams) ?? {};

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Create an academic date, holiday, deadline, notice, or school event. Save as draft until it is ready for publishing."
        title="Create Calendar Event"
      />
      <AdminLanguageTabs
        english={<CalendarEventForm action="/api/admin/calendar" error={params.error} />}
        khmer={<AdminKhmerTranslationForm entries={[]} returnTo="/admin/calendar/new" />}
      />
    </div>
  );
}
