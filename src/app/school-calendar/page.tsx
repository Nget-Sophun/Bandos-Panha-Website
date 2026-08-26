import { pageMetadata } from '@/site-data/pageMetadata';
import { SchoolCalendar } from '@/site-pages/SchoolCalendar';
import { getPublishedCalendarEvents } from '@/lib/calendar';

export const metadata = pageMetadata(
  'School Calendar',
  'Review academic dates, holidays, notices, and upcoming school events for Bandos Panha International School.',
  '/school-calendar',
);

export const dynamic = 'force-dynamic';

export default async function Page() {
  const events = await getPublishedCalendarEvents();

  return (
    <SchoolCalendar
      events={events.map((event) => ({
        id: event.id,
        title: event.title,
        description: event.description,
        startDate: event.startDate.toISOString(),
        endDate: event.endDate?.toISOString() ?? null,
        startTime: event.startTime?.toISOString() ?? null,
        endTime: event.endTime?.toISOString() ?? null,
        location: event.location,
        category: event.category,
        audience: event.audience,
        academicYear: event.academicYear,
        isAllDay: event.isAllDay,
        isFeatured: event.isFeatured,
        imageUrl: event.media?.url ?? null,
        imageAlt: event.media?.altText ?? event.media?.displayName ?? null,
      }))}
    />
  );
}
