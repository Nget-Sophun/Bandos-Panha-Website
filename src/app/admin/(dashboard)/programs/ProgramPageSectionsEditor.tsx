'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { MediaPicker, type MediaPickerItem } from '@/components/admin/MediaPicker';
import type { ProgramCardValue, ProgramGalleryImageValue, ProgramLevelValue, ProgramMilestoneValue, ProgramTextItemValue } from '@/lib/programs';

type ProgramPageSectionsEditorProps = {
  levels: ProgramLevelValue[];
  curriculumHighlights: ProgramCardValue[];
  benefits: ProgramTextItemValue[];
  milestones: ProgramMilestoneValue[];
  learningApproachHighlights: ProgramTextItemValue[];
  standards: ProgramTextItemValue[];
  galleryImages: ProgramGalleryImageValue[];
  media: MediaPickerItem[];
};

type Editable<T> = T & { key: string };

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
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

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#f2f6f3]"
      onClick={onClick}
      type="button"
    >
      <Plus className="h-4 w-4" />
      {label}
    </button>
  );
}

function RemoveButton({ onClick, title }: { onClick: () => void; title: string }) {
  return (
    <button
      className="rounded-md border border-[#e5c6c6] bg-white p-2 text-[#9c2b2b] transition hover:bg-red-50"
      onClick={onClick}
      title={title}
      type="button"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

function EmptyPanel({ label }: { label: string }) {
  return (
    <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">
      No {label} yet.
    </p>
  );
}

function LevelsEditor({ levels, media }: { levels: ProgramLevelValue[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<Editable<ProgramLevelValue>[]>(() => levels.map((item, index) => ({ ...item, key: `level-${index}` })));

  function updateItem(index: number, values: Partial<ProgramLevelValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="levelsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Levels</h3>
          <p className="mt-1 text-xs text-[#607268]">Add each program level with subtitle, description, features, and image from the media library.</p>
        </div>
        <AddButton label="Add Level" onClick={() => setItems((current) => [...current, { key: newKey('level'), title: '', subtitle: '', description: '', features: [], imageUrl: '', imageId: null }])} />
      </div>
      {items.length === 0 ? <EmptyPanel label="levels" /> : null}
      <div className="grid gap-4">
        {items.map((level, index) => (
          <div className={panelClassName()} key={level.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Level {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove level" />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`levelTitle-${level.key}`}>Title</label>
                <input className={fieldClassName()} id={`levelTitle-${level.key}`} name="levelTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={level.title} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`levelSubtitle-${level.key}`}>Subtitle</label>
                <input className={fieldClassName()} id={`levelSubtitle-${level.key}`} name="levelSubtitle" onChange={(event) => updateItem(index, { subtitle: event.target.value })} value={level.subtitle} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`levelDescription-${level.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} id={`levelDescription-${level.key}`} name="levelDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={level.description} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`levelFeatures-${level.key}`}>Features</label>
                <textarea className={`${fieldClassName()} min-h-20`} id={`levelFeatures-${level.key}`} name="levelFeatures" onChange={(event) => updateItem(index, { features: event.target.value.split(/\r?\n|,/).map((feature) => feature.trim()).filter(Boolean) })} value={level.features.join('\n')} />
                <p className="text-xs text-[#607268]">One feature per line.</p>
              </div>
              <MediaPicker
                helperText="Choose an image from the media library."
                initialMedia={media}
                label="Image From Media Library"
                legacyUrlName="levelImageUrl"
                legacyUrlValue={level.imageUrl}
                name="levelImageId"
                value={level.imageId ?? ''}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgramCardsEditor({
  addLabel,
  description,
  fieldPrefix,
  items,
  media,
  title,
}: {
  addLabel: string;
  description?: string;
  fieldPrefix: string;
  items: ProgramCardValue[];
  media: MediaPickerItem[];
  title: string;
}) {
  const [cards, setCards] = useState<Editable<ProgramCardValue>[]>(() => items.map((item, index) => ({ ...item, key: `${fieldPrefix}-${index}` })));

  function updateItem(index: number, values: Partial<ProgramCardValue>) {
    setCards((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name={`${fieldPrefix}Mode`} type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">{title}</h3>
          {description ? <p className="mt-1 text-xs text-[#607268]">{description}</p> : null}
        </div>
        <AddButton label={addLabel} onClick={() => setCards((current) => [...current, { key: newKey(fieldPrefix), title: '', description: '', imageUrl: '', imageId: null }])} />
      </div>
      {cards.length === 0 ? <EmptyPanel label={title.toLowerCase()} /> : null}
      <div className="grid gap-4">
        {cards.map((card, index) => (
          <div className={panelClassName()} key={card.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">{title} {index + 1}</h4>
              <RemoveButton onClick={() => setCards((current) => current.filter((_, itemIndex) => itemIndex !== index))} title={`Remove ${title.toLowerCase()}`} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`${fieldPrefix}Title-${card.key}`}>Title</label>
                <input className={fieldClassName()} id={`${fieldPrefix}Title-${card.key}`} name={`${fieldPrefix}Title`} onChange={(event) => updateItem(index, { title: event.target.value })} value={card.title} />
              </div>
              <MediaPicker
                helperText="Choose an image from the media library."
                initialMedia={media}
                label="Image From Media Library"
                legacyUrlName={`${fieldPrefix}ImageUrl`}
                legacyUrlValue={card.imageUrl}
                name={`${fieldPrefix}ImageId`}
                value={card.imageId ?? ''}
              />
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`${fieldPrefix}Description-${card.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} id={`${fieldPrefix}Description-${card.key}`} name={`${fieldPrefix}Description`} onChange={(event) => updateItem(index, { description: event.target.value })} value={card.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TextItemsEditor({
  addLabel,
  fieldPrefix,
  items,
  title,
}: {
  addLabel: string;
  fieldPrefix: string;
  items: ProgramTextItemValue[];
  title: string;
}) {
  const [cards, setCards] = useState<Editable<ProgramTextItemValue>[]>(() => items.map((item, index) => ({ ...item, key: `${fieldPrefix}-${index}` })));

  function updateItem(index: number, values: Partial<ProgramTextItemValue>) {
    setCards((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name={`${fieldPrefix}Mode`} type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">{title}</h3>
        <AddButton label={addLabel} onClick={() => setCards((current) => [...current, { key: newKey(fieldPrefix), title: '', description: '' }])} />
      </div>
      {cards.length === 0 ? <EmptyPanel label={title.toLowerCase()} /> : null}
      <div className="grid gap-4">
        {cards.map((card, index) => (
          <div className={panelClassName()} key={card.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">{title} {index + 1}</h4>
              <RemoveButton onClick={() => setCards((current) => current.filter((_, itemIndex) => itemIndex !== index))} title={`Remove ${title.toLowerCase()}`} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`${fieldPrefix}Title-${card.key}`}>Title</label>
                <input className={fieldClassName()} id={`${fieldPrefix}Title-${card.key}`} name={`${fieldPrefix}Title`} onChange={(event) => updateItem(index, { title: event.target.value })} value={card.title} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`${fieldPrefix}Description-${card.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} id={`${fieldPrefix}Description-${card.key}`} name={`${fieldPrefix}Description`} onChange={(event) => updateItem(index, { description: event.target.value })} value={card.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MilestonesEditor({ milestones }: { milestones: ProgramMilestoneValue[] }) {
  const [items, setItems] = useState<Editable<ProgramMilestoneValue>[]>(() => milestones.map((item, index) => ({ ...item, key: `milestone-${index}` })));

  function updateItem(index: number, values: Partial<ProgramMilestoneValue>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="milestonesMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Developmental Milestones</h3>
        <AddButton label="Add Milestone" onClick={() => setItems((current) => [...current, { key: newKey('milestone'), label: '', title: '', description: '' }])} />
      </div>
      {items.length === 0 ? <EmptyPanel label="milestones" /> : null}
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div className={panelClassName()} key={item.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Milestone {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove milestone" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[180px_1fr]">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`milestoneLabel-${item.key}`}>Label</label>
                <input className={fieldClassName()} id={`milestoneLabel-${item.key}`} name="milestoneLabel" onChange={(event) => updateItem(index, { label: event.target.value })} value={item.label} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`milestoneTitle-${item.key}`}>Title</label>
                <input className={fieldClassName()} id={`milestoneTitle-${item.key}`} name="milestoneTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={item.title} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`milestoneDescription-${item.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} id={`milestoneDescription-${item.key}`} name="milestoneDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={item.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryEditor({ images, media }: { images: ProgramGalleryImageValue[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<Editable<ProgramGalleryImageValue>[]>(() => images.map((image, index) => ({ ...image, key: `gallery-${index}` })));

  return (
    <div className="space-y-3">
      <input name="galleryImagesMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Life At Bandos Panha Gallery</h3>
        <AddButton label="Add Image" onClick={() => setItems((current) => [...current, { key: newKey('gallery'), imageUrl: '', imageId: null }])} />
      </div>
      {items.length === 0 ? <EmptyPanel label="gallery images" /> : null}
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div className={panelClassName()} key={item.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Gallery Image {index + 1}</h4>
              <RemoveButton onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove gallery image" />
            </div>
            <MediaPicker
              helperText="Choose an image from the media library."
              initialMedia={media}
              label="Image From Media Library"
              legacyUrlName="galleryImageUrl"
              legacyUrlValue={item.imageUrl}
              name="galleryImageId"
              value={item.imageId ?? ''}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProgramPageSectionsEditor({
  levels,
  curriculumHighlights,
  benefits,
  milestones,
  learningApproachHighlights,
  standards,
  galleryImages,
  media,
}: ProgramPageSectionsEditorProps) {
  return (
    <>
      <LevelsEditor levels={levels} media={media} />
      <ProgramCardsEditor
        addLabel="Add Learning Area"
        description="These cards appear as Core Learning Areas."
        fieldPrefix="curriculumHighlight"
        items={curriculumHighlights}
        media={media}
        title="Core Learning Area"
      />
      <TextItemsEditor addLabel="Add Card" fieldPrefix="benefit" items={benefits} title="Why It Matters Card" />
      <MilestonesEditor milestones={milestones} />
      <TextItemsEditor addLabel="Add Highlight" fieldPrefix="learningApproachHighlight" items={learningApproachHighlights} title="Learning Approach Highlight" />
      <TextItemsEditor addLabel="Add Benefit" fieldPrefix="standard" items={standards} title="Program Benefit / Standard" />
      <GalleryEditor images={galleryImages} media={media} />
    </>
  );
}
