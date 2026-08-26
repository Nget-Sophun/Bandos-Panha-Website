import { ContentStatus } from '../../../../../generated/prisma/client';
import { permissionKeys } from '@/lib/auth';
import { prisma } from '@/lib/db';
import {
  buildCalendarData,
  redirectTo,
  requirePermission,
  revalidateCalendarPaths,
} from './calendar-api-helpers';

export async function POST(request: Request) {
  const formData = await request.formData();
  const intent = formData.get('intent') === 'publish' ? 'publish' : 'draft';
  const permission = intent === 'publish' ? permissionKeys.contentPublish : permissionKeys.contentCreate;
  const permissionResult = await requirePermission(permission);

  if (!permissionResult.ok) {
    return permissionResult.response;
  }

  const built = await buildCalendarData({
    request,
    formData,
    pathOnError: '/admin/calendar/new',
    admin: permissionResult.admin,
  });

  if (!built.ok) {
    return built.response;
  }

  await prisma.calendarEvent.create({
    data: {
      ...built.data,
      status: intent === 'publish' ? ContentStatus.PUBLISHED : ContentStatus.DRAFT,
      publishedAt: intent === 'publish' ? new Date() : null,
      publishedById: intent === 'publish' ? permissionResult.admin.id : null,
      createdById: permissionResult.admin.id,
    },
  });

  revalidateCalendarPaths();

  return redirectTo(request, '/admin/calendar');
}
