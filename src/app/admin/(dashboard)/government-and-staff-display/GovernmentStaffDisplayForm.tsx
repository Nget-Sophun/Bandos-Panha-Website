import Link from 'next/link';
import { Save } from 'lucide-react';

import { ContentStatus, type Media, type StaffProfile } from '../../../../../generated/prisma/client';
import { MediaPicker } from '@/components/admin/MediaPicker';
import type { GovernmentStaffDisplayConfig } from '@/lib/about-content';
import { statusBadgeClassName, statusLabel } from '@/lib/about-content';

type StaffOption = Pick<StaffProfile, 'id' | 'name' | 'title' | 'department' | 'staffGroup' | 'status' | 'sortOrder'> & {
  photo: { displayName: string | null; fileName: string } | null;
};

type StaffSelectionKey = 'featuredStaffIds' | 'leadershipStaffIds' | 'teachingStaffIds';

type SectionDefinition = {
  key: StaffSelectionKey;
  title: string;
  description: string;
  selectionMode: 'single' | 'multiple';
};

type GovernmentStaffDisplayFormProps = {
  staff: StaffOption[];
  config: GovernmentStaffDisplayConfig;
  canUpdate: boolean;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'url' | 'status' | 'mimeType' | 'role'>[];
  error?: string;
  saved?: string;
};

const sections: SectionDefinition[] = [
  {
    key: 'featuredStaffIds',
    title: 'Featured Staff Section',
    description: 'Select one staff profile for the Principal spotlight section on the public page.',
    selectionMode: 'single',
  },
  {
    key: 'leadershipStaffIds',
    title: 'Department Leadership Section',
    description: 'Select multiple staff profiles to show in the leadership cards grid.',
    selectionMode: 'multiple',
  },
  {
    key: 'teachingStaffIds',
    title: 'Our Teaching Staff Section',
    description: 'Select multiple staff profiles to show in the compact teaching staff grid.',
    selectionMode: 'multiple',
  },
];

function selectedSet(config: GovernmentStaffDisplayConfig, key: StaffSelectionKey) {
  return new Set(config[key]);
}

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20 disabled:bg-[#edf3ef]';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function photoLabel(staffMember: StaffOption) {
  return staffMember.photo?.displayName ?? staffMember.photo?.fileName ?? 'No photo';
}

function StaffCheckboxList({
  staff,
  name,
  selected,
  disabled,
  selectionMode,
}: {
  staff: StaffOption[];
  name: StaffSelectionKey;
  selected: Set<string>;
  disabled: boolean;
  selectionMode: SectionDefinition['selectionMode'];
}) {
  if (staff.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-[#c8d8ce] bg-[#f8faf9] p-5 text-sm text-[#607268]">
        Create staff profiles first, then return here to choose who appears in this section.
      </div>
    );
  }

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {selectionMode === 'single' ? (
        <label className="flex gap-3 rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4 transition hover:border-[#9fb6a8]">
          <input
            className="mt-1 h-4 w-4 shrink-0 accent-[#00502e]"
            defaultChecked={selected.size === 0}
            disabled={disabled}
            name={name}
            type="radio"
            value=""
          />
          <span className="min-w-0 flex-1">
            <span className="font-semibold text-[#0f3d2e]">No principal selected</span>
            <span className="mt-1 block text-xs text-[#607268]">Hide the principal spotlight until a profile is ready.</span>
          </span>
        </label>
      ) : null}
      {staff.map((staffMember) => (
        <label className="flex gap-3 rounded-md border border-[#d9e5de] bg-white p-4 transition hover:border-[#9fb6a8]" key={`${name}-${staffMember.id}`}>
          <input
            className="mt-1 h-4 w-4 shrink-0 accent-[#00502e]"
            defaultChecked={selected.has(staffMember.id)}
            disabled={disabled}
            name={name}
            type={selectionMode === 'single' ? 'radio' : 'checkbox'}
            value={staffMember.id}
          />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#0f3d2e]">{staffMember.name}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClassName(staffMember.status)}`}>
                {statusLabel(staffMember.status)}
              </span>
            </span>
            <span className="mt-1 block text-xs text-[#607268]">
              {staffMember.title}
              {staffMember.department ? ` / ${staffMember.department}` : ''}
            </span>
            <span className="mt-2 block text-[11px] uppercase tracking-[0.08em] text-[#7a8d83]">
              {staffMember.staffGroup} / Sort {staffMember.sortOrder} / {photoLabel(staffMember)}
            </span>
            {staffMember.status !== ContentStatus.PUBLISHED ? (
              <span className="mt-2 block text-xs font-medium text-[#765f2d]">
                This profile can be selected, but it will only show publicly after it is published.
              </span>
            ) : null}
          </span>
        </label>
      ))}
    </div>
  );
}

export function GovernmentStaffDisplayForm({ staff, config, canUpdate, media, error, saved }: GovernmentStaffDisplayFormProps) {
  return (
    <form action="/api/admin/government-and-staff-display" className="space-y-5" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      {saved ? <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Display settings saved.</div> : null}

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-base font-bold text-[#0f3d2e]">Hero Section</h2>
          <p className="mt-1 text-sm leading-6 text-[#607268]">
            Edit the title, intro text, and background image shown at the top of the public Government & Staff page.
          </p>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="heroTitle">Title</label>
            <input
              className={fieldClassName()}
              defaultValue={config.heroTitle}
              disabled={!canUpdate}
              id="heroTitle"
              name="heroTitle"
              required
            />
          </div>
          <MediaPicker
            allowUpload={canUpdate}
            helperText="Choose the hero background image from the media library."
            initialMedia={media}
            label="Hero Background Image"
            name="heroImageId"
            status="any"
            value={config.heroImageId ?? ''}
          />
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="heroDescription">Description</label>
            <textarea
              className={`${fieldClassName()} min-h-24`}
              defaultValue={config.heroDescription}
              disabled={!canUpdate}
              id="heroDescription"
              name="heroDescription"
              required
            />
          </div>
        </div>
      </section>

      {sections.map((section) => (
        <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm" key={section.key}>
          <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0f3d2e]">{section.title}</h2>
              <p className="mt-1 text-sm leading-6 text-[#607268]">{section.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#edf3ef] px-3 py-1 text-xs font-semibold text-[#4f6258]">
                {section.selectionMode === 'single' ? 'Single select' : 'Multi-select'}
              </span>
              <span className="rounded-full bg-[#edf3ef] px-3 py-1 text-xs font-semibold text-[#4f6258]">
                {section.selectionMode === 'single' ? Math.min(config[section.key].length, 1) : config[section.key].length} selected
              </span>
            </div>
          </div>
          <StaffCheckboxList
            disabled={!canUpdate}
            name={section.key}
            selected={selectedSet(config, section.key)}
            selectionMode={section.selectionMode}
            staff={staff}
          />
        </section>
      ))}

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#607268]">
          Public display uses published staff profiles from <Link className="font-semibold text-[#00502e] hover:underline" href="/admin/staff">Staff</Link>.
        </p>
        {canUpdate ? (
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e]" type="submit">
            <Save className="h-4 w-4" />
            Save Display
          </button>
        ) : (
          <span className="text-sm font-semibold text-[#607268]">View only</span>
        )}
      </div>
    </form>
  );
}
