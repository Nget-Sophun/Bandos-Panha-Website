import { Save } from 'lucide-react';

import type { ContentStatus, Media } from '../../../../../generated/prisma/client';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { fallbackPoliciesPageConfig, type PoliciesPageConfig } from '@/lib/about-content';
import { PolicyCategoriesEditor, PolicyIntroBadgesEditor } from './PoliciesPageSectionsEditor';

type PolicyDocumentOption = {
  id: string;
  title: string;
  slug: string;
  status: ContentStatus;
  documentMediaId: string | null;
  document?: {
    displayName: string | null;
    fileName: string;
  } | null;
};

type PoliciesPageFormProps = {
  canUpdate: boolean;
  config: PoliciesPageConfig;
  error?: string;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'url' | 'status' | 'mimeType' | 'role'>[];
  policies: PolicyDocumentOption[];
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
  disabled,
  label,
  name,
  value,
}: {
  disabled: boolean;
  label: string;
  name: keyof PoliciesPageConfig;
  value: string;
}) {
  return (
    <div className="space-y-2">
      <label className={labelClassName()} htmlFor={name}>{label}</label>
      <input className={fieldClassName()} defaultValue={value} disabled={disabled} id={name} name={name} />
    </div>
  );
}

function TextAreaField({
  disabled,
  label,
  name,
  rows = 4,
  value,
}: {
  disabled: boolean;
  label: string;
  name: keyof PoliciesPageConfig;
  rows?: number;
  value: string;
}) {
  return (
    <div className="space-y-2">
      <label className={labelClassName()} htmlFor={name}>{label}</label>
      <textarea className={fieldClassName()} defaultValue={value} disabled={disabled} id={name} name={name} rows={rows} />
    </div>
  );
}

export function PoliciesPageForm({ canUpdate, config, error, media, saved }: PoliciesPageFormProps) {
  const policyCategories = Array.isArray(config.policyCategories) ? config.policyCategories : fallbackPoliciesPageConfig.policyCategories;

  return (
    <form action="/api/admin/policies/page-content" className="space-y-5" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      {saved ? <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Policies page content saved.</div> : null}
      {config.generalPolicyIds.map((id) => <input key={`general-${id}`} name="generalPolicyIds" type="hidden" value={id} />)}
      {config.academicPolicyIds.map((id) => <input key={`academic-${id}`} name="academicPolicyIds" type="hidden" value={id} />)}
      {config.conductPolicyIds.map((id) => <input key={`conduct-${id}`} name="conductPolicyIds" type="hidden" value={id} />)}
      {config.privacyPolicyIds.map((id) => <input key={`privacy-${id}`} name="privacyPolicyIds" type="hidden" value={id} />)}
      {config.documentPolicyIds.map((id) => <input key={`document-${id}`} name="documentPolicyIds" type="hidden" value={id} />)}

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
        <h2 className="text-base font-bold text-[#0f3d2e]">Intro Section</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Title" name="introTitle" value={config.introTitle} />
          <div className="lg:col-span-2">
            <TextAreaField disabled={!canUpdate} label="Description" name="introDescription" value={config.introDescription} />
          </div>
          <PolicyIntroBadgesEditor badges={config.introBadges} canUpdate={canUpdate} media={media} />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Highlight Cards</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TextField disabled={!canUpdate} label="Primary Highlight Title" name="highlightTitle" value={config.highlightTitle} />
          <MediaPicker allowUpload={canUpdate} initialMedia={media} label="Primary Icon From Media Library" name="highlightIconImageId" status="any" value={config.highlightIconImageId ?? ''} />
          <div className="lg:col-span-2">
            <TextAreaField disabled={!canUpdate} label="Primary Description" name="highlightDescription" value={config.highlightDescription} />
          </div>
          <TextField disabled={!canUpdate} label="Secondary Highlight Title" name="secondaryHighlightTitle" value={config.secondaryHighlightTitle} />
          <MediaPicker allowUpload={canUpdate} initialMedia={media} label="Secondary Icon From Media Library" name="secondaryHighlightIconImageId" status="any" value={config.secondaryHighlightIconImageId ?? ''} />
          <div className="lg:col-span-2">
            <TextAreaField disabled={!canUpdate} label="Secondary Description" name="secondaryHighlightDescription" value={config.secondaryHighlightDescription} />
          </div>
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Policy Sections And Documents</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <PolicyCategoriesEditor canUpdate={canUpdate} categories={policyCategories} media={media} />
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#607268]">Policy records below still control publishing and standalone document records.</p>
        {canUpdate ? (
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#0f3d2e]" type="submit">
            <Save className="h-4 w-4" />
            Save Page Content
          </button>
        ) : (
          <span className="text-sm font-semibold text-[#607268]">View only</span>
        )}
      </div>
    </form>
  );
}
