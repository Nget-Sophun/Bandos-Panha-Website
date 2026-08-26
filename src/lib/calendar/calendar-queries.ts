import { ContentStatus, MediaStatus } from '../../../generated/prisma/client';
import { prisma } from '@/lib/db';

export const publicCalendarEventInclude = {
  media: true,
} as const;

export async function getPublishedCalendarEvents() {
  const events = await prisma.calendarEvent.findMany({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        not: null,
      },
    },
    include: publicCalendarEventInclude,
    orderBy: [{ startDate: 'asc' }, { sortOrder: 'asc' }, { createdAt: 'asc' }],
  });

  return events.map((event) => ({
    ...event,
    media: event.media?.status === MediaStatus.APPROVED ? event.media : null,
  }));
}
