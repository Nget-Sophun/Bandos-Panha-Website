'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { MediaPicker, type MediaPickerItem } from '@/components/admin/MediaPicker';
import type {
  AwardCertificationCertification,
  AwardCertificationMilestone,
  AwardCertificationPageConfig,
  AwardCertificationPillar,
} from '@/lib/about-content';

type AwardCertificationSectionsEditorProps = {
  canUpdate: boolean;
  config: AwardCertificationPageConfig;
  media: MediaPickerItem[];
};

type Editable<T> = T & { key: string };

const pillarIconOptions: AwardCertificationPillar['iconKey'][] = ['book', 'globe', 'activity'];
const certificationIconOptions: AwardCertificationCertification['iconKey'][] = ['gavel', 'award', 'medal'];

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20 disabled:bg-[#edf3ef]';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function panelClassName() {
  return 'rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4';
}

function newKey(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function AddButton({ disabled, label, onClick }: { disabled: boolean; label: string; onClick: () => void }) {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#f2f6f3] disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      <Plus className="h-4 w-4" />
      {label}
    </button>
  );
}

function RemoveButton({ disabled, onClick, title }: { disabled: boolean; onClick: () => void; title: string }) {
  return (
    <button
      className="rounded-md border border-[#e5c6c6] bg-white p-2 text-[#9c2b2b] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
      disabled={disabled}
      onClick={onClick}
      title={title}
      type="button"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

export function PillarsEditor({ canUpdate, media, pillars }: { canUpdate: boolean; media: MediaPickerItem[]; pillars: AwardCertificationPillar[] }) {
  const [items, setItems] = useState<Editable<AwardCertificationPillar>[]>(() => pillars.map((pillar, index) => ({ ...pillar, key: `pillar-${index}` })));

  function updateItem(index: number, values: Partial<AwardCertificationPillar>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Pillars</h3>
          <p className="mt-1 text-xs text-[#607268]">Add, remove, and edit pillar cards. Icons can come from Media Library.</p>
        </div>
        <AddButton
          disabled={!canUpdate}
          label="Add Pillar"
          onClick={() => setItems((current) => [...current, { key: newKey('pillar'), iconKey: 'book', iconImageId: null, title: '', description: '', items: [] }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No pillars yet.</p> : null}
      <div className="grid gap-4">
        {items.map((pillar, index) => (
          <div className={panelClassName()} key={pillar.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Pillar {index + 1}</h4>
              <RemoveButton disabled={!canUpdate} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove pillar" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
              <div className="space-y-3">
                <MediaPicker allowUpload={canUpdate} helperText="Choose an image or icon from the media library." initialMedia={media} label="Icon From Media Library" name="pillarIconImageId" status="any" value={pillar.iconImageId ?? ''} />
                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`pillarIconKey-${pillar.key}`}>Fallback Icon</label>
                  <select
                    className={fieldClassName()}
                    disabled={!canUpdate}
                    id={`pillarIconKey-${pillar.key}`}
                    name="pillarIconKey"
                    onChange={(event) => updateItem(index, { iconKey: event.target.value as AwardCertificationPillar['iconKey'] })}
                    value={pillar.iconKey}
                  >
                    {pillarIconOptions.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`pillarTitle-${pillar.key}`}>Title</label>
                <input className={fieldClassName()} disabled={!canUpdate} id={`pillarTitle-${pillar.key}`} name="pillarTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={pillar.title} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`pillarDescription-${pillar.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} disabled={!canUpdate} id={`pillarDescription-${pillar.key}`} name="pillarDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={pillar.description} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`pillarItems-${pillar.key}`}>Items</label>
                <textarea className={`${fieldClassName()} min-h-24`} disabled={!canUpdate} id={`pillarItems-${pillar.key}`} name="pillarItems" onChange={(event) => updateItem(index, { items: event.target.value.split(/\r?\n/) })} value={pillar.items.join('\n')} />
                <p className="text-xs text-[#607268]">One item per line.</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CertificationsEditor({ canUpdate, certifications, media }: { canUpdate: boolean; certifications: AwardCertificationCertification[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<Editable<AwardCertificationCertification>[]>(() => certifications.map((certification, index) => ({ ...certification, key: `certification-${index}` })));

  function updateItem(index: number, values: Partial<AwardCertificationCertification>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Certifications</h3>
        <AddButton disabled={!canUpdate} label="Add Certification" onClick={() => setItems((current) => [...current, { key: newKey('certification'), iconKey: 'award', iconImageId: null, title: '' }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No certifications yet.</p> : null}
      <div className="grid gap-4">
        {items.map((certification, index) => (
          <div className={panelClassName()} key={certification.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Certification {index + 1}</h4>
              <RemoveButton disabled={!canUpdate} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove certification" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_180px_1fr]">
              <MediaPicker allowUpload={canUpdate} helperText="Choose an image or icon from the media library." initialMedia={media} label="Icon From Media Library" name="certificationIconImageId" status="any" value={certification.iconImageId ?? ''} />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`certificationIconKey-${certification.key}`}>Fallback Icon</label>
                <select className={fieldClassName()} disabled={!canUpdate} id={`certificationIconKey-${certification.key}`} name="certificationIconKey" onChange={(event) => updateItem(index, { iconKey: event.target.value as AwardCertificationCertification['iconKey'] })} value={certification.iconKey}>
                  {certificationIconOptions.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`certificationTitle-${certification.key}`}>Title</label>
                <input className={fieldClassName()} disabled={!canUpdate} id={`certificationTitle-${certification.key}`} name="certificationTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={certification.title} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MilestonesEditor({ canUpdate, milestones }: { canUpdate: boolean; milestones: AwardCertificationMilestone[] }) {
  const [items, setItems] = useState<Editable<AwardCertificationMilestone>[]>(() => milestones.map((milestone, index) => ({ ...milestone, key: `milestone-${index}` })));

  function updateItem(index: number, values: Partial<AwardCertificationMilestone>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Milestones</h3>
        <AddButton disabled={!canUpdate} label="Add Milestone" onClick={() => setItems((current) => [...current, { key: newKey('milestone'), year: '', title: '', description: '' }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No milestones yet.</p> : null}
      <div className="grid gap-4">
        {items.map((milestone, index) => (
          <div className={panelClassName()} key={milestone.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Milestone {index + 1}</h4>
              <RemoveButton disabled={!canUpdate} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove milestone" />
            </div>
            <div className="grid gap-4 md:grid-cols-[120px_1fr]">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`milestoneYear-${milestone.key}`}>Year</label>
                <input className={fieldClassName()} disabled={!canUpdate} id={`milestoneYear-${milestone.key}`} name="milestoneYear" onChange={(event) => updateItem(index, { year: event.target.value })} value={milestone.year} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`milestoneTitle-${milestone.key}`}>Title</label>
                <input className={fieldClassName()} disabled={!canUpdate} id={`milestoneTitle-${milestone.key}`} name="milestoneTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={milestone.title} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className={labelClassName()} htmlFor={`milestoneDescription-${milestone.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} disabled={!canUpdate} id={`milestoneDescription-${milestone.key}`} name="milestoneDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={milestone.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GalleryEditor({ canUpdate, imageIds, media }: { canUpdate: boolean; imageIds: (string | null)[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<Array<{ key: string; imageId: string | null }>>(() => imageIds.map((imageId, index) => ({ key: `gallery-${index}`, imageId })));

  return (
    <div className="space-y-3 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Gallery Images</h3>
        <AddButton disabled={!canUpdate} label="Add Image" onClick={() => setItems((current) => [...current, { key: newKey('gallery'), imageId: null }])} />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No gallery images yet.</p> : null}
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((item, index) => (
          <div className={panelClassName()} key={item.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Gallery Image {index + 1}</h4>
              <RemoveButton disabled={!canUpdate} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove gallery image" />
            </div>
            <MediaPicker allowUpload={canUpdate} initialMedia={media} label="Image From Media Library" name="galleryImageIds" status="any" value={item.imageId ?? ''} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AwardCertificationSectionsEditor({ canUpdate, config, media }: AwardCertificationSectionsEditorProps) {
  return (
    <div className="space-y-6">
      <PillarsEditor canUpdate={canUpdate} media={media} pillars={config.pillars} />
      <CertificationsEditor canUpdate={canUpdate} certifications={config.certifications} media={media} />
      <MilestonesEditor canUpdate={canUpdate} milestones={config.milestones} />
      <GalleryEditor canUpdate={canUpdate} imageIds={config.galleryImageIds} media={media} />
    </div>
  );
}
