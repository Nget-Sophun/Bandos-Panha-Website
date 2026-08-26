'use client';

import Link from 'next/link';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { MediaPicker, type MediaPickerItem } from '@/components/admin/MediaPicker';
import type { HomeImage, HomePageContent, HomeTrustIconKey } from '@/lib/home-content';

type HomePageFormProps = {
  content: HomePageContent;
  media: MediaPickerItem[];
  canUpdate: boolean;
  error?: string;
  saved?: string;
};

const iconOptions: HomeTrustIconKey[] = ['book', 'building', 'graduation', 'globe', 'heart', 'languages', 'map', 'shield', 'users'];
const iconHelp = `Icons: ${iconOptions.join(', ')}.`;
const emptyIconImage: HomeImage = { mediaId: null, url: '', alt: '' };

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20 disabled:bg-[#edf3ef]';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function sectionClassName() {
  return 'rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm';
}

function statsText(content: HomePageContent) {
  return content.stats.map((stat) => `${stat.value} | ${stat.label}`).join('\n');
}

function ImageFields({
  disabled,
  image,
  label,
  media,
  name,
}: {
  disabled: boolean;
  image: HomeImage;
  label: string;
  media: MediaPickerItem[];
  name: string;
}) {
  return (
    <>
      <MediaPicker
        allowUpload={!disabled}
        initialMedia={media}
        label={label}
        name={`${name}MediaId`}
        status="any"
        value={image.mediaId ?? ''}
      />
    </>
  );
}

type TrustFactor = HomePageContent['trust']['factors'][number];
type EditableTrustFactor = TrustFactor & { key: string };
type PartnerLogo = HomePageContent['partners']['logos'][number];
type EditablePartnerLogo = PartnerLogo & { key: string };

function newTrustFactor(): EditableTrustFactor {
  return {
    key: `trust-factor-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    iconKey: 'book',
    iconImage: emptyIconImage,
    title: '',
    description: '',
  };
}

function newPartnerLogo(): EditablePartnerLogo {
  return {
    key: `partner-logo-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    image: { mediaId: null, url: '', alt: '' },
    linkUrl: '',
  };
}

function TrustFactorsEditor({ disabled, factors, media }: { disabled: boolean; factors: TrustFactor[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<EditableTrustFactor[]>(() =>
    factors.map((factor, index) => ({ ...factor, key: `trust-factor-${index}` })),
  );

  function updateItem(index: number, values: Partial<TrustFactor>) {
    setItems((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)),
    );
  }

  function removeItem(index: number) {
    setItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <div className="space-y-3">
      <input name="trustFactorsMode" type="hidden" value="fields" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Trust Cards</h3>
          <p className="mt-1 text-xs text-[#607268]">{iconHelp}</p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#f2f6f3] disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
          disabled={disabled}
          onClick={() => setItems((current) => [...current, newTrustFactor()])}
          type="button"
        >
          <Plus className="h-4 w-4" />
          Add Card
        </button>
      </div>

      <datalist id="home-trust-icon-options">
        {iconOptions.map((icon) => (
          <option key={icon} value={icon} />
        ))}
      </datalist>

      {items.length === 0 ? (
        <div className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">
          No trust cards yet.
        </div>
      ) : null}

      <div className="space-y-4">
        {items.map((factor, index) => (
          <div className="rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4" key={factor.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Trust Card {index + 1}</h4>
              <button
                className="rounded-md border border-[#e5c6c6] bg-white p-2 text-[#9c2b2b] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
                disabled={disabled}
                onClick={() => removeItem(index)}
                title="Remove trust card"
                type="button"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
              <div className="space-y-3">
                <MediaPicker
                  allowUpload={!disabled}
                  helperText="Choose an image or icon from the media library. The fallback icon is used when no media is selected."
                  initialMedia={media}
                  label="Icon From Media Library"
                  name="trustFactorIconMediaId"
                  status="any"
                  value={factor.iconImage.mediaId ?? ''}
                />
                <label className={labelClassName()} htmlFor={`trustFactorIconKey-${factor.key}`}>Fallback Icon</label>
                <input
                  className={fieldClassName()}
                  disabled={disabled}
                  id={`trustFactorIconKey-${factor.key}`}
                  list="home-trust-icon-options"
                  name="trustFactorIconKey"
                  onChange={(event) => updateItem(index, { iconKey: event.target.value as HomeTrustIconKey })}
                  placeholder="book"
                  value={factor.iconKey}
                />
              </div>
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`trustFactorTitle-${factor.key}`}>Title</label>
                <input
                  className={fieldClassName()}
                  disabled={disabled}
                  id={`trustFactorTitle-${factor.key}`}
                  name="trustFactorTitle"
                  onChange={(event) => updateItem(index, { title: event.target.value })}
                  value={factor.title}
                />
              </div>
              <div className="space-y-2 lg:col-span-2">
                <label className={labelClassName()} htmlFor={`trustFactorDescription-${factor.key}`}>Description</label>
                <textarea
                  className={`${fieldClassName()} min-h-24`}
                  disabled={disabled}
                  id={`trustFactorDescription-${factor.key}`}
                  name="trustFactorDescription"
                  onChange={(event) => updateItem(index, { description: event.target.value })}
                  value={factor.description}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PartnerLogosEditor({ disabled, logos, media }: { disabled: boolean; logos: PartnerLogo[]; media: MediaPickerItem[] }) {
  const [items, setItems] = useState<EditablePartnerLogo[]>(() =>
    logos.map((logo, index) => ({ ...logo, key: `partner-logo-${index}` })),
  );

  function updateItem(index: number, values: Partial<PartnerLogo>) {
    setItems((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, ...values } : item)),
    );
  }

  function removeItem(index: number) {
    setItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0f3d2e]">Partner Logos</h3>
          <p className="mt-1 text-xs text-[#607268]">Only logos appear on the public home page. The link is optional.</p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#f2f6f3] disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
          disabled={disabled}
          onClick={() => setItems((current) => [...current, newPartnerLogo()])}
          type="button"
        >
          <Plus className="h-4 w-4" />
          Add Logo
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-md border border-dashed border-[#b8cec2] bg-[#f8faf9] px-4 py-5 text-sm text-[#607268]">
          No partner logos yet.
        </div>
      ) : null}

      <div className="space-y-4">
        {items.map((logo, index) => (
          <div className="rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4" key={logo.key}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#0f3d2e]">Partner Logo {index + 1}</h4>
              <button
                className="rounded-md border border-[#e5c6c6] bg-white p-2 text-[#9c2b2b] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:bg-[#edf3ef] disabled:text-[#607268]"
                disabled={disabled}
                onClick={() => removeItem(index)}
                title="Remove partner logo"
                type="button"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
              <MediaPicker
                allowUpload={!disabled}
                helperText="Choose an approved logo image from the media library."
                initialMedia={media}
                label="Logo"
                name="partnerLogoMediaId"
                status="any"
                value={logo.image.mediaId ?? ''}
              />
              <div className="space-y-2">
                <label className={labelClassName()} htmlFor={`partnerLogoLinkUrl-${logo.key}`}>Partner Link</label>
                <input
                  className={fieldClassName()}
                  disabled={disabled}
                  id={`partnerLogoLinkUrl-${logo.key}`}
                  name="partnerLogoLinkUrl"
                  onChange={(event) => updateItem(index, { linkUrl: event.target.value })}
                  placeholder="https://partner.example"
                  value={logo.linkUrl}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomePageForm({ content, media, canUpdate, error, saved }: HomePageFormProps) {
  const disabled = !canUpdate;

  return (
    <form action="/api/admin/home" className="space-y-5" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      {saved ? <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Home page content saved.</div> : null}

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Hero</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="heroVideoUrl">Background Video URL</label>
            <input className={fieldClassName()} defaultValue={content.hero.videoUrl} disabled={disabled} id="heroVideoUrl" name="heroVideoUrl" required />
          </div>
          <ImageFields disabled={disabled} image={content.hero.poster} label="Fallback Poster Image" media={media} name="heroPoster" />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Intro</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="introEyebrow">Eyebrow</label>
            <input className={fieldClassName()} defaultValue={content.intro.eyebrow} disabled={disabled} id="introEyebrow" name="introEyebrow" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="introTitle">Title</label>
            <input className={fieldClassName()} defaultValue={content.intro.title} disabled={disabled} id="introTitle" name="introTitle" required />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="introParagraphs">Paragraphs</label>
            <textarea className={`${fieldClassName()} min-h-36`} defaultValue={content.intro.paragraphs.join('\n')} disabled={disabled} id="introParagraphs" name="introParagraphs" required />
            <p className="text-xs text-[#607268]">One paragraph per line.</p>
          </div>
          <ImageFields disabled={disabled} image={content.intro.image} label="Intro Image" media={media} name="introImage" />
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="introQuote">Quote</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={content.intro.quote} disabled={disabled} id="introQuote" name="introQuote" required />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="introQuoteAuthor">Quote Author</label>
            <input className={fieldClassName()} defaultValue={content.intro.quoteAuthor} disabled={disabled} id="introQuoteAuthor" name="introQuoteAuthor" required />
          </div>
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Stats And Section Labels</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="stats">Stats</label>
            <textarea className={`${fieldClassName()} min-h-24 font-mono text-xs`} defaultValue={statsText(content)} disabled={disabled} id="stats" name="stats" />
            <p className="text-xs text-[#607268]">One per line: value | label. Campus and core program numbers are edited here.</p>
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="programsTitle">Programs Title</label>
            <input className={fieldClassName()} defaultValue={content.programs.title} disabled={disabled} id="programsTitle" name="programsTitle" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="programsDescription">Programs Description</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={content.programs.description} disabled={disabled} id="programsDescription" name="programsDescription" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="campusesTitle">Campuses Title</label>
            <input className={fieldClassName()} defaultValue={content.campuses.title} disabled={disabled} id="campusesTitle" name="campusesTitle" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="campusesCtaLabel">Campuses CTA Label</label>
            <input className={fieldClassName()} defaultValue={content.campuses.ctaLabel} disabled={disabled} id="campusesCtaLabel" name="campusesCtaLabel" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="newsTitle">News Title</label>
            <input className={fieldClassName()} defaultValue={content.news.title} disabled={disabled} id="newsTitle" name="newsTitle" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="newsCtaLabel">News CTA Label</label>
            <input className={fieldClassName()} defaultValue={content.news.ctaLabel} disabled={disabled} id="newsCtaLabel" name="newsCtaLabel" />
          </div>
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Trust Section</h2>
        <div className="mt-5 grid gap-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor="trustTitle">Title</label>
              <input className={fieldClassName()} defaultValue={content.trust.title} disabled={disabled} id="trustTitle" name="trustTitle" />
            </div>
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor="trustDescription">Description</label>
              <textarea className={`${fieldClassName()} min-h-24`} defaultValue={content.trust.description} disabled={disabled} id="trustDescription" name="trustDescription" />
            </div>
          </div>
        <TrustFactorsEditor disabled={disabled} factors={content.trust.factors} media={media} />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Partners Section</h2>
        <div className="mt-5 space-y-5">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="partnersTitle">Title</label>
            <input className={fieldClassName()} defaultValue={content.partners.title} disabled={disabled} id="partnersTitle" name="partnersTitle" />
          </div>
          <PartnerLogosEditor disabled={disabled} logos={content.partners.logos} media={media} />
        </div>
      </section>

      <section className={sectionClassName()}>
        <h2 className="text-base font-bold text-[#0f3d2e]">Gallery</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="galleryTitle">Gallery Title</label>
            <input className={fieldClassName()} defaultValue={content.gallery.title} disabled={disabled} id="galleryTitle" name="galleryTitle" />
          </div>
          {content.gallery.images.slice(0, 7).map((image, index) => (
            <div className="rounded-md border border-[#d9e5de] bg-[#f8faf9] p-4" key={`gallery-${index}`}>
              <h3 className="mb-4 text-sm font-bold text-[#0f3d2e]">Gallery Image {index + 1}</h3>
              <div className="grid gap-4">
                <ImageFields disabled={disabled} image={image} label={`Image ${index + 1}`} media={media} name={`galleryImage${index}`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#607268]">
          Public page: <Link className="font-semibold text-[#00502e] hover:underline" href="/">/</Link>
        </p>
        {canUpdate ? (
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0f3d2e]" type="submit">
            <Save className="h-4 w-4" />
            Save Home Page
          </button>
        ) : (
          <span className="text-sm font-semibold text-[#607268]">View only</span>
        )}
      </div>
    </form>
  );
}
