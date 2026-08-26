import { ContentStatus } from '../../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { canPublishCalendarEvent } from '@/lib/calendar';
import { prisma } from '@/lib/db';
import {
  redirectTo,
  redirectWithError,
  requirePermission,
  revalidateCalendarPaths,
} from '../../calendar-api-helpers';

type CalendarStatusRouteProps = {
  params: Promise<{
    eventId: string;
  }>;
};

export async function POST(request: Request, { params }: CalendarStatusRouteProps) {
  const { eventId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent');
  const permission =
    intent === 'archive' ? permissionKeys.contentArchive : permissionKeys.contentPublish;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const event = await prisma.calendarEvent.findUniqueOrThrow({
    where: { id: eventId },
  });

  if (intent === 'publish') {
    if (!canPublishCalendarEvent(event)) {
      return redirectWithError(
        request,
        '/admin/calendar',
        'Published events require title, slug, category, audience, and a valid date range.',
      );
    }

    await prisma.calendarEvent.update({
      where: { id: eventId },
      data: {
        status: ContentStatus.PUBLISHED,
        publishedAt: event.publishedAt ?? new Date(),
        publishedById: permissionResult.admin.id,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'unpublish') {
    await prisma.calendarEvent.update({
      where: { id: eventId },
      data: {
        status: ContentStatus.DRAFT,
        publishedAt: null,
        publishedById: null,
        updatedById: permissionResult.admin.id,
      },
    });
  }

  if (intent === 'archive') {
    await prisma.calendarEvent.update({
      where: { id: eventId },
      data: {
        status: ContentStatus.ARCHIVED,
        archivedAt: new Date(),
        updatedById: permissionResult.admin.id,
      },
    });
  }

  revalidateCalendarPaths();

  return redirectTo(request, '/admin/calendar');
}
