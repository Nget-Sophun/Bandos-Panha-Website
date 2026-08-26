import { Save } from 'lucide-react';

import { AdminCard } from '@/components/admin/AdminCard';
import type { PublicTranslationEntry } from '@/lib/i18n/public-language-settings';

type AdminKhmerTranslationFormProps = {
  entries: PublicTranslationEntry[];
  returnTo: string;
  canUpdate?: boolean;
  emptyMessage?: string;
};

type FieldView = {
  entry: PublicTranslationEntry;
  fieldLabel: string;
  groupLabel: string;
  isLong: boolean;
};

type SectionView = {
  title: string;
  groups: Map<string, FieldView[]>;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20 disabled:bg-[#edf3ef]';
}

function sectionClassName() {
  return 'rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm';
}

function normalizePath(path: string[]) {
  return path[0] === 'config' ? path.slice(1) : path;
}

function humanizeSegment(segment: string) {
  return segment
    .replace(/\[(\d+)\]/g, ' $1')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\bcta\b/gi, 'CTA')
    .replace(/\bseo\b/gi, 'SEO')
    .replace(/\bid\b/gi, 'ID')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\w\S*/g, (word) => (word === word.toUpperCase() ? word : word.charAt(0).toUpperCase() + word.slice(1)));
}

function fieldLabelFor(entry: PublicTranslationEntry) {
  const path = normalizePath(entry.path);
  const last = path[path.length - 1];

  return last ? humanizeSegment(last) : 'Khmer Text';
}

function sectionTitleFor(entry: PublicTranslationEntry) {
  const path = normalizePath(entry.path);
  const first = path[0];

  if (first) {
    return humanizeSegment(first);
  }

  return entry.sources[0] ?? 'Khmer Content';
}

function groupLabelFor(entry: PublicTranslationEntry) {
  const path = normalizePath(entry.path);
  const groupSegments = path.slice(1, -1).filter((segment) => segment !== 'image' && segment !== 'iconImage');

  return groupSegments.map(humanizeSegment).join(' / ');
}

function isLongText(value: string) {
  return value.length > 90 || value.includes('\n') || /[.!?។]\s/.test(value);
}

function buildSections(entries: PublicTranslationEntry[]) {
  const sections = new Map<string, SectionView>();

  entries.forEach((entry) => {
    const sectionTitle = sectionTitleFor(entry);
    const groupLabel = groupLabelFor(entry);
    const section = sections.get(sectionTitle) ?? { title: sectionTitle, groups: new Map<string, FieldView[]>() };
    const group = section.groups.get(groupLabel) ?? [];

    group.push({
      entry,
      fieldLabel: fieldLabelFor(entry),
      groupLabel,
      isLong: isLongText(entry.english),
    });
    section.groups.set(groupLabel, group);
    sections.set(sectionTitle, section);
  });

  return Array.from(sections.values());
}

function KhmerField({
  field,
  index,
  canUpdate,
}: {
  field: FieldView;
  index: number;
  canUpdate: boolean;
}) {
  const id = `admin-khmer-${index}`;

  return (
    <div className={`space-y-2 ${field.isLong ? 'lg:col-span-2' : ''}`}>
      <input name="english" type="hidden" value={field.entry.english} />
      <label className="block text-sm font-semibold text-[#0f3d2e]" htmlFor={id}>
        {field.fieldLabel}
      </label>
      {field.isLong ? (
        <textarea
          className={`${fieldClassName()} min-h-24`}
          defaultValue={field.entry.khmer}
          disabled={!canUpdate}
          id={id}
          maxLength={1200}
          name="khmer"
        />
      ) : (
        <input
          className={fieldClassName()}
          defaultValue={field.entry.khmer}
          disabled={!canUpdate}
          id={id}
          maxLength={1200}
          name="khmer"
        />
      )}
      <p className="text-xs leading-5 text-[#607268]">English: {field.entry.english}</p>
    </div>
  );
}

export function AdminKhmerTranslationForm({
  entries,
  returnTo,
  canUpdate = true,
  emptyMessage = 'Save the English content first, then return here to add Khmer translations.',
}: AdminKhmerTranslationFormProps) {
  if (entries.length === 0) {
    return (
      <AdminCard className="p-5">
        <h2 className="text-base font-bold text-[#0f3d2e]">Khmer Content</h2>
        <p className="mt-2 text-sm text-[#607268]">{emptyMessage}</p>
      </AdminCard>
    );
  }

  const sections = buildSections(entries);
  let fieldIndex = 0;

  return (
    <form action="/api/admin/translations/partial" className="space-y-5" method="POST">
      <input name="returnTo" type="hidden" value={returnTo} />

      <AdminCard className="p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0f3d2e]">Khmer Content</h2>
            <p className="mt-1 text-sm text-[#607268]">
              Fill Khmer text in the same section layout as the English editor. Media is managed from the English tab.
            </p>
          </div>
          <span className="rounded-full bg-[#e6f0ea] px-3 py-1 text-xs font-semibold text-[#00502e]">
            {entries.length} fields
          </span>
        </div>
      </AdminCard>

      {sections.map((section) => (
        <section className={sectionClassName()} key={section.title}>
          <h2 className="text-base font-bold text-[#0f3d2e]">{section.title}</h2>
          <div className="mt-5 space-y-4">
            {Array.from(section.groups.entries()).map(([groupLabel, fields]) => {
              const fieldsContent = (
                <div className="grid gap-5 lg:grid-cols-2">
                  {fields.map((field) => {
                    fieldIndex += 1;

                    return <KhmerField canUpdate={canUpdate} field={field} index={fieldIndex} key={`${field.entry.english}-${fieldIndex}`} />;
                  })}
                </div>
              );

              return groupLabel ? (
                <div className="rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4" key={groupLabel}>
                  <h3 className="mb-4 text-sm font-bold text-[#0f3d2e]">{groupLabel}</h3>
                  {fieldsContent}
                </div>
              ) : (
                <div key="root-fields">{fieldsContent}</div>
              );
            })}
          </div>
        </section>
      ))}

      {canUpdate ? (
        <div className="sticky bottom-0 flex justify-end border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur">
          <button className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e]" type="submit">
            <Save className="h-4 w-4" />
            Save Khmer
          </button>
        </div>
      ) : null}
    </form>
  );
}
