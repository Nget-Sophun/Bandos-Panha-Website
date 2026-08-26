import Link from 'next/link';
import { Save } from 'lucide-react';

import { ContentStatus, type Award, type Media } from '../../../../../generated/prisma/client';
import type { AwardCertificationPageConfig } from '@/lib/about-content';
import { statusBadgeClassName, statusLabel } from '@/lib/about-content';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { CertificationsEditor, GalleryEditor, MilestonesEditor, PillarsEditor } from './AwardCertificationSectionsEditor';

type AwardOption = Pick<Award, 'id' | 'title' | 'awardType' | 'issuer' | 'status' | 'sortOrder'>;

type AwardCertificationPageFormProps = {
  awards: AwardOption[];
  config: AwardCertificationPageConfig;
  canUpdate: boolean;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'url' | 'status' | 'mimeType' | 'role'>[];
  error?: string;
  saved?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20 disabled:bg-[#edf3ef]';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function sectionClassName() {
  return 'rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm';
}

function TextField({
  label,
  name,
  value,
  disabled,
}: {
  label: string;
  name: keyof AwardCertificationPageConfig;
  value: string;
  disabled: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className={labelClassName()} htmlFor={name}>{label}</label>
      <input className={fieldClassName()} defaultValue={value} disabled={disabled} id={name} name={name} />
    </div>
  );
}

function TextAreaField({
  label,
  name,
  value,
  disabled,
  rows = 4,
}: {
  label: string;
  name: keyof AwardCertificationPageConfig;
  value: string;
  disabled: boolean;
  rows?: number;
}) {
  return (
    <div className="space-y-2">
      <label className={labelClassName()} htmlFor={name}>{label}</label>
      <textarea className={fieldClassName()} defaultValue={value} disabled={disabled} id={name} name={name} rows={rows} />
    </div>
  );
}

function AwardCheckboxList({ awards, selectedIds, disabled }: { awards: AwardOption[]; selectedIds: string[]; disabled: boolean }) {
  const selected = new Set(selectedIds);

  if (awards.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-[#c8d8ce] bg-[#f8faf9] p-5 text-sm text-[#607268]">
        Create awards first, then return here to choose featured recognitions.
      </div>
    );
  }

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {awards.map((award) => (
        <label className="flex gap-3 rounded-md border border-[#d9e5de] bg-white p-4 transition hover:border-[#9fb6a8]" key={award.id}>
          <input
            className="mt-1 h-4 w-4 shrink-0 accent-[#00502e]"
            defaultChecked={selected.has(award.id)}
            disabled={disabled}
            name="featuredAwardIds"
            type="checkbox"
            value={award.id}
          />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#0f3d2e]">{award.title}</span>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusBadgeClassName(award.status)}`}>
                {statusLabel(award.status)}
              </span>
            </span>
            <span className="mt-1 block text-xs text-[#607268]">
              {award.awardType}
              {award.issuer ? ` / ${award.issuer}` : ''}
            </span>
            <span className="mt-2 block text-[11px] uppercase tracking-[0.08em] text-[#7a8d83]">Sort {award.sortOrder}</span>
            {award.status !== ContentStatus.PUBLISHED ? (
              <span className="mt-2 block text-xs font-medium text-[#765f2d]">
                This award can be selected, but it will only show publicly after it is published.
              </span>
            ) : null}
          </span>
        </label>
      ))}
    </div>
  );
}

export function AwardCertificationPageForm({
  awards,
  config,
  canUpdate,
  media,
  error,
  saved,
}: AwardCertificationPageFormProps) {
  return (
    <form action="/api/admin/award-and-certification" className="space-y-5" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      {saved ? <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Award & Certification page saved.</div> : null}

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Hero</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Eyebrow" name="heroEyebrow" value={config.heroEyebrow} />
          <TextField disabled={!canUpdate} label="Title" name="heroTitle" value={config.heroTitle} />
          <div className="lg:col-span-2">
            <TextAreaField disabled={!canUpdate} label="Description" name="heroDescription" rows={3} value={config.heroDescription} />
          </div>
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Commitment Section</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Title" name="introTitle" value={config.introTitle} />
          <MediaPicker allowUpload={canUpdate} initialMedia={media} label="Intro Image" name="introImageId" value={config.introImageId} />
          <div className="lg:col-span-2">
            <TextAreaField disabled={!canUpdate} label="Description" name="introDescription" value={config.introDescription} />
          </div>
          <TextField disabled={!canUpdate} label="Metric 1 Value" name="campusMetricValue" value={config.campusMetricValue} />
          <TextField disabled={!canUpdate} label="Metric 1 Label" name="campusMetricLabel" value={config.campusMetricLabel} />
          <TextField disabled={!canUpdate} label="Metric 2 Value" name="excellenceMetricValue" value={config.excellenceMetricValue} />
          <TextField disabled={!canUpdate} label="Metric 2 Label" name="excellenceMetricLabel" value={config.excellenceMetricLabel} />
          <TextField disabled={!canUpdate} label="Badge Title" name="introBadgeTitle" value={config.introBadgeTitle} />
          <TextField disabled={!canUpdate} label="Badge Description" name="introBadgeDescription" value={config.introBadgeDescription} />
        </div>
      </section>

      <section className={sectionClassName()}>
        <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0f3d2e]">Featured Recognitions</h2>
            <p className="mt-1 text-sm leading-6 text-[#607268]">
              Select awards from <Link className="font-semibold text-[#00502e] hover:underline" href="/admin/awards">Admin Awards</Link>.
            </p>
          </div>
          <span className="rounded-full bg-[#edf3ef] px-3 py-1 text-xs font-semibold text-[#4f6258]">
            {config.featuredAwardIds.length} selected
          </span>
        </div>
        <div className="mb-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Section Title" name="featuredTitle" value={config.featuredTitle} />
          <TextField disabled={!canUpdate} label="Section Description" name="featuredDescription" value={config.featuredDescription} />
        </div>
        <AwardCheckboxList awards={awards} disabled={!canUpdate} selectedIds={config.featuredAwardIds} />
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Pillars Of Excellence</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Section Title" name="pillarsTitle" value={config.pillarsTitle} />
          <TextField disabled={!canUpdate} label="Section Description" name="pillarsDescription" value={config.pillarsDescription} />
        </div>
        <div className="mt-5">
          <PillarsEditor canUpdate={canUpdate} media={media} pillars={config.pillars} />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Certifications And Milestones</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Certifications Title" name="certificationsTitle" value={config.certificationsTitle} />
          <TextField disabled={!canUpdate} label="Milestones Title" name="milestonesTitle" value={config.milestonesTitle} />
        </div>
        <div className="mt-5 space-y-6">
          <CertificationsEditor canUpdate={canUpdate} certifications={config.certifications} media={media} />
          <MilestonesEditor canUpdate={canUpdate} milestones={config.milestones} />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Gallery And CTA</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Gallery Title" name="galleryTitle" value={config.galleryTitle} />
          <TextField disabled={!canUpdate} label="CTA Title" name="ctaTitle" value={config.ctaTitle} />
          <GalleryEditor canUpdate={canUpdate} imageIds={config.galleryImageIds} media={media} />
          <div className="lg:col-span-2">
            <TextAreaField disabled={!canUpdate} label="CTA Description" name="ctaDescription" value={config.ctaDescription} />
          </div>
          <TextField disabled={!canUpdate} label="Primary CTA Label" name="primaryCtaLabel" value={config.primaryCtaLabel} />
          <TextField disabled={!canUpdate} label="Primary CTA URL" name="primaryCtaUrl" value={config.primaryCtaUrl} />
          <TextField disabled={!canUpdate} label="Secondary CTA Label" name="secondaryCtaLabel" value={config.secondaryCtaLabel} />
          <TextField disabled={!canUpdate} label="Secondary CTA URL" name="secondaryCtaUrl" value={config.secondaryCtaUrl} />
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#607268]">
          Public featured recognitions use published awards from <Link className="font-semibold text-[#00502e] hover:underline" href="/admin/awards">Awards</Link>.
        </p>
        {canUpdate ? (
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e]" type="submit">
            <Save className="h-4 w-4" />
            Save Page
          </button>
        ) : (
          <span className="text-sm font-semibold text-[#607268]">View only</span>
        )}
      </div>
    </form>
  );
}
