import { ContentStatus } from '../../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import {
  buildCalendarData,
  getPublishedData,
  redirectTo,
  requirePermission,
  revalidateCalendarPaths,
} from '../calendar-api-helpers';

type CalendarEventRouteProps = {
  params: Promise<{
    eventId: string;
  }>;
};

export async function POST(request: Request, { params }: CalendarEventRouteProps) {
  const { eventId } = await params;
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentUpdate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const existing = await prisma.calendarEvent.findUniqueOrThrow({
    where: { id: eventId },
    select: { status: true },
  });
  const built = await buildCalendarData({
    request,
    formData,
    pathOnError: `/admin/calendar/${eventId}/edit`,
    currentId: eventId,
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  await prisma.calendarEvent.update({
    where: { id: eventId },
    data: {
      ...built.data,
      ...getPublishedData({
        intent,
        adminId: permissionResult.admin.id,
        wasPublished: existing.status === ContentStatus.PUBLISHED,
      }),
    },
  });

  revalidateCalendarPaths();

  return redirectTo(request, '/admin/calendar');
}
