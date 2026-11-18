'use client';

import Link from 'next/link';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { MediaPicker, type MediaPickerItem } from '@/components/admin/MediaPicker';
import type { AboutIconKey, AboutImage, AboutPageContent } from '@/lib/about-content';

type AboutBandosPanhaFormProps = {
  content: AboutPageContent;
  media: MediaPickerItem[];
  canUpdate: boolean;
  error?: string;
  saved?: string;
};

const iconOptions: AboutIconKey[] = [
  'beaker',
  'building',
  'check',
  'cpu',
  'graduation',
  'handshake',
  'languages',
  'lightbulb',
  'map',
  'rocket',
  'scale',
  'shield',
  'trophy',
  'users',
];

const emptyIconImage: AboutImage = { mediaId: null, url: '', alt: '' };

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20 disabled:bg-[#edf3ef]';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function sectionClassName() {
  return 'rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm';
}

function panelClassName() {
  return 'rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4';
}

function newKey(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function ImageFields({
  image,
  label,
  media,
  name,
}: {
  image: AboutImage;
  label: string;
  media: MediaPickerItem[];
  name: string;
}) {
  return (
    <>
      <MediaPicker
        initialMedia={media}
        label={label}
        name={`${name}MediaId`}
        status="any"
        value={image.mediaId ?? ''}
      />
    </>
  );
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

function IconField({
  disabled,
  id,
  image,
  media,
  mediaName,
  name,
  onChange,
  value,
}: {
  disabled: boolean;
  id: string;
  image: AboutImage;
  media: MediaPickerItem[];
  mediaName: string;
  name: string;
  onChange: (value: AboutIconKey) => void;
  value: AboutIconKey;
}) {
  return (
    <div className="space-y-3">
      <MediaPicker
        allowUpload={!disabled}
        helperText="Choose an image or icon from the media library. The fallback icon is used when no media is selected."
        initialMedia={media}
        label="Icon From Media Library"
        name={mediaName}
        status="any"
        value={image.mediaId ?? ''}
      />
      <div className="space-y-2">
        <label className={labelClassName()} htmlFor={id}>Fallback Icon</label>
        <input
          className={fieldClassName()}
          disabled={disabled}
          id={id}
          list="about-icon-options"
          name={name}
          onChange={(event) => onChange(event.target.value as AboutIconKey)}
          placeholder="check"
          value={value}
        />
      </div>
    </div>
  );
}

type Editable<T> = T & { key: string };
type StatItem = AboutPageContent['stats'][number];
type ValueItem = AboutPageContent['missionVision']['values'][number];
type PillarItem = AboutPageContent['philosophy']['pillars'][number];
type TrustCardItem = AboutPageContent['trust']['cards'][number];
type TimelineItem = AboutPageContent['timeline']['items'][number];

function StatsEditor({ disabled, media, stats }: { disabled: boolean; media: MediaPickerItem[]; stats: StatItem[] }) {
  const [items, setItems] = useState<Editable<StatItem>[]>(() => stats.map((item, index) => ({ ...item, key: `stat-${index}` })));

  function updateItem(index: number, values: Partial<StatItem>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3 lg:col-span-2">
      <input name="statsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Stats Section</h3>
          <p className="mt-1 text-xs text-[#607268]">Add, remove, and edit the icon, value, and label for each stat.</p>
        </div>
        <AddButton
          disabled={disabled}
          label="Add Stat"
          onClick={() => setItems((current) => [...current, { key: newKey('stat'), iconKey: 'check', iconImage: emptyIconImage, value: '', label: '' }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No stats yet.</p> : null}
      <div className="grid gap-4">
        {items.map((stat, index) => (
          <div className={panelClassName()} key={stat.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Stat {index + 1}</h4>
              <RemoveButton disabled={disabled} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove stat" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr_1fr]">
              <IconField disabled={disabled} id={`statIconKey-${stat.key}`} image={stat.iconImage} media={media} mediaName="statIconMediaId" name="statIconKey" onChange={(iconKey) => updateItem(index, { iconKey })} value={stat.iconKey} />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`statValue-${stat.key}`}>Value</label>
                <input className={fieldClassName()} disabled={disabled} id={`statValue-${stat.key}`} name="statValue" onChange={(event) => updateItem(index, { value: event.target.value })} value={stat.value} />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`statLabel-${stat.key}`}>Label</label>
                <input className={fieldClassName()} disabled={disabled} id={`statLabel-${stat.key}`} name="statLabel" onChange={(event) => updateItem(index, { label: event.target.value })} value={stat.label} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CoreValuesEditor({ disabled, media, values }: { disabled: boolean; media: MediaPickerItem[]; values: ValueItem[] }) {
  const [items, setItems] = useState<Editable<ValueItem>[]>(() => values.map((item, index) => ({ ...item, key: `value-${index}` })));

  function updateItem(index: number, values: Partial<ValueItem>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3 lg:col-span-2">
      <input name="valuesMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Core Values Section</h3>
        <AddButton
          disabled={disabled}
          label="Add Value"
          onClick={() => setItems((current) => [...current, { key: newKey('value'), iconKey: 'check', iconImage: emptyIconImage, title: '', description: '' }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No core values yet.</p> : null}
      <div className="grid gap-4">
        {items.map((value, index) => (
          <div className={panelClassName()} key={value.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Core Value {index + 1}</h4>
              <RemoveButton disabled={disabled} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove core value" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
              <IconField disabled={disabled} id={`valueIconKey-${value.key}`} image={value.iconImage} media={media} mediaName="valueIconMediaId" name="valueIconKey" onChange={(iconKey) => updateItem(index, { iconKey })} value={value.iconKey} />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`valueTitle-${value.key}`}>Title</label>
                <input className={fieldClassName()} disabled={disabled} id={`valueTitle-${value.key}`} name="valueTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={value.title} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`valueDescription-${value.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} disabled={disabled} id={`valueDescription-${value.key}`} name="valueDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={value.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PillarsEditor({ disabled, media, pillars }: { disabled: boolean; media: MediaPickerItem[]; pillars: PillarItem[] }) {
  const [items, setItems] = useState<Editable<PillarItem>[]>(() => pillars.map((item, index) => ({ ...item, key: `pillar-${index}` })));

  function updateItem(index: number, values: Partial<PillarItem>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3 lg:col-span-2">
      <input name="pillarsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Philosophy Pillars</h3>
        <AddButton
          disabled={disabled}
          label="Add Pillar"
          onClick={() => setItems((current) => [...current, { key: newKey('pillar'), iconKey: 'lightbulb', iconImage: emptyIconImage, title: '', description: '' }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No philosophy pillars yet.</p> : null}
      <div className="grid gap-4">
        {items.map((pillar, index) => (
          <div className={panelClassName()} key={pillar.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Pillar {index + 1}</h4>
              <RemoveButton disabled={disabled} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove pillar" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
              <IconField disabled={disabled} id={`pillarIconKey-${pillar.key}`} image={pillar.iconImage} media={media} mediaName="pillarIconMediaId" name="pillarIconKey" onChange={(iconKey) => updateItem(index, { iconKey })} value={pillar.iconKey} />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`pillarTitle-${pillar.key}`}>Title</label>
                <input className={fieldClassName()} disabled={disabled} id={`pillarTitle-${pillar.key}`} name="pillarTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={pillar.title} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`pillarDescription-${pillar.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} disabled={disabled} id={`pillarDescription-${pillar.key}`} name="pillarDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={pillar.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrustCardsEditor({ disabled, cards, media }: { disabled: boolean; cards: TrustCardItem[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<Editable<TrustCardItem>[]>(() => cards.map((item, index) => ({ ...item, key: `trust-card-${index}` })));

  function updateItem(index: number, values: Partial<TrustCardItem>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="trustCardsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Trust Cards</h3>
        <AddButton
          disabled={disabled}
          label="Add Trust Card"
          onClick={() => setItems((current) => [...current, { key: newKey('trust-card'), iconKey: 'check', iconImage: emptyIconImage, title: '', description: '' }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No trust cards yet.</p> : null}
      <div className="grid gap-4">
        {items.map((card, index) => (
          <div className={panelClassName()} key={card.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Trust Card {index + 1}</h4>
              <RemoveButton disabled={disabled} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove trust card" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
              <IconField disabled={disabled} id={`trustCardIconKey-${card.key}`} image={card.iconImage} media={media} mediaName="trustCardIconMediaId" name="trustCardIconKey" onChange={(iconKey) => updateItem(index, { iconKey })} value={card.iconKey} />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`trustCardTitle-${card.key}`}>Title</label>
                <input className={fieldClassName()} disabled={disabled} id={`trustCardTitle-${card.key}`} name="trustCardTitle" onChange={(event) => updateItem(index, { title: event.target.value })} value={card.title} />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`trustCardDescription-${card.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} disabled={disabled} id={`trustCardDescription-${card.key}`} name="trustCardDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={card.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineEditor({ disabled, items: timelineItems, media }: { disabled: boolean; items: TimelineItem[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<Editable<TimelineItem>[]>(() => timelineItems.map((item, index) => ({ ...item, key: `timeline-${index}` })));

  function updateItem(index: number, values: Partial<TimelineItem>) {
    setItems((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)));
  }

  return (
    <div className="space-y-3">
      <input name="timelineItemsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-[#0f3d2e]">Timeline Items</h3>
        <AddButton
          disabled={disabled}
          label="Add Timeline Item"
          onClick={() => setItems((current) => [...current, { key: newKey('timeline'), year: '', title: '', description: '', iconKey: 'trophy', iconImage: emptyIconImage, color: 'primary' }])}
        />
      </div>
      {items.length === 0 ? <p className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">No timeline items yet.</p> : null}
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div className={panelClassName()} key={item.key}>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Timeline Item {index + 1}</h4>
              <RemoveButton disabled={disabled} onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} title="Remove timeline item" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[140px_minmax(260px,320px)_160px_1fr]">
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`timelineItemYear-${item.key}`}>Year</label>
                <input className={fieldClassName()} disabled={disabled} id={`timelineItemYear-${item.key}`} name="timelineItemYear" onChange={(event) => updateItem(index, { year: event.target.value })} value={item.year} />
              </div>
              <IconField disabled={disabled} id={`timelineItemIconKey-${item.key}`} image={item.iconImage} media={media} mediaName="timelineItemIconMediaId" name="timelineItemIconKey" onChange={(iconKey) => updateItem(index, { iconKey })} value={item.iconKey} />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`timelineItemColor-${item.key}`}>Color</label>
                <select className={fieldClassName()} disabled={disabled} id={`timelineItemColor-${item.key}`} name="timelineItemColor" onChange={(event) => updateItem(index, { color: event.target.value as TimelineItem['color'] })} value={item.color}>
                  <option value="primary">Primary</option>
                  <option value="secondary">Secondary</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`timelineItemTitle-${item.key}`}>Title (Optional)</label>
                <input className={fieldClassName()} disabled={disabled} id={`timelineItemTitle-${item.key}`} name="timelineItemTitle" onChange={(event) => updateItem(index, { title: event.target.value })} placeholder="Optional title" value={item.title} />
              </div>
              <div className="space-y-2 lg:col-span-4">
                <label className={labelClassName()} htmlFor={`timelineItemDescription-${item.key}`}>Description</label>
                <textarea className={`${fieldClassName()} min-h-24`} disabled={disabled} id={`timelineItemDescription-${item.key}`} name="timelineItemDescription" onChange={(event) => updateItem(index, { description: event.target.value })} value={item.description} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutBandosPanhaForm({ content, media, canUpdate, error, saved }: AboutBandosPanhaFormProps) {
  const disabled = !canUpdate;

  return (
    <form action="/api/admin/about-bandos-panha" className="space-y-5" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      {saved ? <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">About page content saved.</div> : null}

      <datalist id="about-icon-options">
        {iconOptions.map((icon) => (
          <option key={icon} value={icon} />
        ))}
      </datalist>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Hero</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="heroEyebrow">Eyebrow</label>
            <input className={fieldClassName()} defaultValue={content.hero.eyebrow} id="heroEyebrow" name="heroEyebrow" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="heroTitle">Title</label>
            <input className={fieldClassName()} defaultValue={content.hero.title} id="heroTitle" name="heroTitle" required />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="heroDescription">Description</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={content.hero.description} id="heroDescription" name="heroDescription" required />
          </div>
          <ImageFields image={content.hero.image} label="Hero Image" media={media} name="heroImage" />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Overview</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="overviewTitle">Title</label>
            <input className={fieldClassName()} defaultValue={content.overview.title} id="overviewTitle" name="overviewTitle" required />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="overviewParagraphs">Paragraphs</label>
            <textarea className={`${fieldClassName()} min-h-36`} defaultValue={content.overview.paragraphs.join('\n')} id="overviewParagraphs" name="overviewParagraphs" required />
            <p className="text-xs text-[#607268]">One paragraph per line.</p>
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="overviewBadgeValue">Badge Value</label>
            <input className={fieldClassName()} defaultValue={content.overview.badgeValue} id="overviewBadgeValue" name="overviewBadgeValue" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="overviewBadgeLabel">Badge Label</label>
            <input className={fieldClassName()} defaultValue={content.overview.badgeLabel} id="overviewBadgeLabel" name="overviewBadgeLabel" />
          </div>
          <ImageFields image={content.overview.image} label="Overview Image" media={media} name="overviewImage" />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Stats, Vision, Mission, Values</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <StatsEditor disabled={disabled} media={media} stats={content.stats} />
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="visionTitle">Vision Title</label>
            <input className={fieldClassName()} defaultValue={content.missionVision.visionTitle} id="visionTitle" name="visionTitle" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="missionTitle">Mission Title</label>
            <input className={fieldClassName()} defaultValue={content.missionVision.missionTitle} id="missionTitle" name="missionTitle" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="visionBody">Vision Body</label>
            <textarea className={`${fieldClassName()} min-h-28`} defaultValue={content.missionVision.visionBody} id="visionBody" name="visionBody" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="missionBody">Mission Body</label>
            <textarea className={`${fieldClassName()} min-h-28`} defaultValue={content.missionVision.missionBody} id="missionBody" name="missionBody" />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="valuesTitle">Values Title</label>
            <input className={fieldClassName()} defaultValue={content.missionVision.valuesTitle} id="valuesTitle" name="valuesTitle" />
          </div>
          <CoreValuesEditor disabled={disabled} media={media} values={content.missionVision.values} />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Philosophy</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="philosophyTitle">Title</label>
            <input className={fieldClassName()} defaultValue={content.philosophy.title} id="philosophyTitle" name="philosophyTitle" required />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="philosophyBody">Body</label>
            <textarea className={`${fieldClassName()} min-h-32`} defaultValue={content.philosophy.body} id="philosophyBody" name="philosophyBody" required />
          </div>
          <PillarsEditor disabled={disabled} media={media} pillars={content.philosophy.pillars} />
          <ImageFields image={content.philosophy.image} label="Philosophy Image" media={media} name="philosophyImage" />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Curriculum Paths</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="curriculumTitle">Section Title</label>
            <input className={fieldClassName()} defaultValue={content.curriculum.title} id="curriculumTitle" name="curriculumTitle" required />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="curriculumIntro">Section Intro</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={content.curriculum.intro} id="curriculumIntro" name="curriculumIntro" required />
          </div>
        </div>
        <div className="mt-5 grid gap-5">
          {content.curriculum.paths.slice(0, 3).map((path, index) => (
            <div className={panelClassName()} key={`${path.title}-${index}`}>
              <h3 className="text-sm font-bold text-[#0f3d2e]">Path {index + 1}</h3>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`curriculumPath${index}Title`}>Title</label>
                  <input className={fieldClassName()} defaultValue={path.title} id={`curriculumPath${index}Title`} name={`curriculumPath${index}Title`} />
                </div>
                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`curriculumPath${index}Overlay`}>Overlay</label>
                  <select className={fieldClassName()} defaultValue={path.overlay} id={`curriculumPath${index}Overlay`} name={`curriculumPath${index}Overlay`}>
                    <option value="black">Black</option>
                    <option value="green">Green</option>
                    <option value="gold">Gold</option>
                  </select>
                </div>
                <div className="space-y-2 lg:col-span-2">
                  <label className={labelClassName()} htmlFor={`curriculumPath${index}Description`}>Description</label>
                  <textarea className={`${fieldClassName()} min-h-20`} defaultValue={path.description} id={`curriculumPath${index}Description`} name={`curriculumPath${index}Description`} />
                </div>
                <ImageFields image={path.image} label={`Path ${index + 1} Image`} media={media} name={`curriculumPath${index}Image`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Trust Cards And Timeline</h2>
        <div className="mt-5 grid gap-5">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="trustTitle">Trust Section Title</label>
            <input className={fieldClassName()} defaultValue={content.trust.title} id="trustTitle" name="trustTitle" required />
          </div>
          <TrustCardsEditor cards={content.trust.cards} disabled={disabled} media={media} />
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="timelineTitle">Timeline Section Title</label>
            <input className={fieldClassName()} defaultValue={content.timeline.title} id="timelineTitle" name="timelineTitle" placeholder="e.g. Our Journey of Growth" />
          </div>
          <TimelineEditor disabled={disabled} items={content.timeline.items} media={media} />
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#607268]">
          Public page: <Link className="font-semibold text-[#00502e] hover:underline" href="/about/bandos-panha">/about/bandos-panha</Link>
        </p>
        {canUpdate ? (
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e]" type="submit">
            <Save className="h-4 w-4" />
            Save About Page
          </button>
        ) : (
          <span className="text-sm font-semibold text-[#607268]">View only</span>
        )}
      </div>
    </form>
  );
}
