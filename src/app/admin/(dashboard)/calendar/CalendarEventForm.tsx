import Link from 'next/link';

import { ContentStatus, type CalendarEvent } from '../../../../../generated/prisma/client';
import { calendarAudiences, calendarCategories, calendarStatusLabel } from '@/lib/calendar';
import { CalendarSubmitButton } from './CalendarSubmitButton';

type CalendarEventFormProps = {
  action: string;
  event?: CalendarEvent | null;
  error?: string;
};

function formatDateInput(value: Date | null | undefined) {
  return value ? value.toISOString().slice(0, 10) : '';
}

function formatTimeInput(value: Date | null | undefined) {
  return value ? value.toISOString().slice(11, 16) : '';
}

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function optionLabel(value: string) {
  return value
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function CalendarEventForm({ action, event, error }: CalendarEventFormProps) {
  const isPublished = event?.status === ContentStatus.PUBLISHED;

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="title">
              Title
            </label>
            <input
              className={fieldClassName()}
              defaultValue={event?.title ?? ''}
              id="title"
              maxLength={180}
              name="title"
              required
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="slug">
              Slug
            </label>
            <input
              className={fieldClassName()}
              defaultValue={event?.slug ?? ''}
              id="slug"
              maxLength={140}
              name="slug"
              placeholder="auto-generated from title if blank"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="academicYear">
              Academic Year
            </label>
            <input
              className={fieldClassName()}
              defaultValue={event?.academicYear ?? ''}
              id="academicYear"
              name="academicYear"
              placeholder="2026-2027"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="category">
              Category
            </label>
            <select
              className={fieldClassName()}
              defaultValue={event?.category ?? 'academic'}
              id="category"
              name="category"
              required
            >
              {calendarCategories.map((category) => (
                <option key={category} value={category}>
                  {optionLabel(category)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="audience">
              Audience
            </label>
            <select
              className={fieldClassName()}
              defaultValue={event?.audience ?? 'all'}
              id="audience"
              name="audience"
              required
            >
              {calendarAudiences.map((audience) => (
                <option key={audience} value={audience}>
                  {optionLabel(audience)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="description">
              Description
            </label>
            <textarea
              className={`${fieldClassName()} min-h-28`}
              defaultValue={event?.description ?? ''}
              id="description"
              maxLength={600}
              name="description"
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Schedule</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="startDate">
              Start Date
            </label>
            <input
              className={fieldClassName()}
              defaultValue={formatDateInput(event?.startDate)}
              id="startDate"
              name="startDate"
              required
              type="date"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="endDate">
              End Date
            </label>
            <input
              className={fieldClassName()}
              defaultValue={formatDateInput(event?.endDate)}
              id="endDate"
              name="endDate"
              type="date"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="startTime">
              Start Time
            </label>
            <input
              className={fieldClassName()}
              defaultValue={formatTimeInput(event?.startTime)}
              id="startTime"
              name="startTime"
              type="time"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="endTime">
              End Time
            </label>
            <input
              className={fieldClassName()}
              defaultValue={formatTimeInput(event?.endTime)}
              id="endTime"
              name="endTime"
              type="time"
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="location">
              Location
            </label>
            <input
              className={fieldClassName()}
              defaultValue={event?.location ?? ''}
              id="location"
              name="location"
            />
          </div>

          <label className="flex items-center gap-3 rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3 text-sm font-semibold text-[#0f3d2e]">
            <input
              className="h-4 w-4 accent-[#00502e]"
              defaultChecked={event?.isAllDay ?? true}
              name="isAllDay"
              type="checkbox"
            />
            All-day event
          </label>

          <label className="flex items-center gap-3 rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3 text-sm font-semibold text-[#0f3d2e]">
            <input
              className="h-4 w-4 accent-[#00502e]"
              defaultChecked={event?.isFeatured ?? false}
              name="isFeatured"
              type="checkbox"
            />
            Feature this event
          </label>
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">
          Status: <span className="font-semibold text-[#0f3d2e]">{calendarStatusLabel(event?.status ?? ContentStatus.DRAFT)}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
            href="/admin/calendar"
          >
            Cancel
          </Link>
          <CalendarSubmitButton value="draft">
            {isPublished ? 'Save Changes' : 'Save Draft'}
          </CalendarSubmitButton>
          <CalendarSubmitButton value="publish" variant="primary">
            Publish
          </CalendarSubmitButton>
        </div>
      </div>
    </form>
  );
}
