import Link from 'next/link';

import { ContentStatus, type Campus, type Media, type Program, type ProgramSection } from '../../../../../generated/prisma/client';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { itemsFromJson, programStatusLabel, textFromJson, type ProgramCardValue, type ProgramGalleryImageValue, type ProgramLevelValue, type ProgramMilestoneValue, type ProgramTextItemValue } from '@/lib/programs';
import { ProgramPageSectionsEditor } from './ProgramPageSectionsEditor';
import { ProgramSubmitButton } from './ProgramSubmitButton';

type ProgramWithRelations = Program & {
  campuses: { campusId: string }[];
  sections: ProgramSection[];
};

type ProgramFormProps = {
  action: string;
  program: ProgramWithRelations;
  campuses: Pick<Campus, 'id' | 'name' | 'slug' | 'status' | 'city'>[];
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'url' | 'status' | 'role' | 'mimeType'>[];
  error?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function sectionDescription(body: unknown) {
  if (body && typeof body === 'object' && 'description' in body) {
    const description = (body as { description?: unknown }).description;
    return typeof description === 'string' ? description : '';
  }

  return '';
}

function sectionString(body: unknown, key: string) {
  if (body && typeof body === 'object' && key in body) {
    const value = (body as Record<string, unknown>)[key];
    return typeof value === 'string' ? value : '';
  }

  return '';
}

function sectionStringList(body: unknown, key: string) {
  if (body && typeof body === 'object' && key in body) {
    const value = (body as Record<string, unknown>)[key];
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
  }

  return [];
}

function jsonTextItems(value: unknown): ProgramTextItemValue[] {
  if (!value || typeof value !== 'object' || !('items' in value)) {
    return [];
  }

  const items = (value as { items?: unknown }).items;

  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => {
      if (typeof item === 'string') {
        return { title: item, description: '' };
      }

      if (item && typeof item === 'object') {
        const record = item as Record<string, unknown>;
        return {
          title: typeof record.title === 'string' ? record.title : '',
          description: typeof record.description === 'string' ? record.description : '',
        };
      }

      return { title: '', description: '' };
    })
    .filter((item) => item.title);
}

function levelsItems(program: ProgramWithRelations): ProgramLevelValue[] {
  return program.sections
    .filter((section) => section.sectionType === 'level')
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((section) => ({
      title: section.title,
      subtitle: section.subtitle ?? '',
      description: sectionDescription(section.body),
      features: sectionStringList(section.body, 'features'),
      imageUrl: sectionString(section.body, 'imageUrl'),
      imageId: section.imageId,
    }));
}

function cardSectionItems(program: ProgramWithRelations, sectionType: string): ProgramCardValue[] {
  const sections = program.sections
    .filter((section) => section.sectionType === sectionType)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((section) => ({
      title: section.title,
      description: sectionDescription(section.body),
      imageUrl: sectionString(section.body, 'imageUrl'),
      imageId: section.imageId,
    }));

  if (sections.length > 0 || sectionType !== 'learning_area') {
    return sections;
  }

  return itemsFromJson(program.curriculumHighlights).map((title) => ({
    title,
    description: '',
    imageUrl: '',
    imageId: null,
  }));
}

function milestonesItems(program: ProgramWithRelations): ProgramMilestoneValue[] {
  return program.sections
    .filter((section) => section.sectionType === 'milestone')
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((section) => ({
      label: section.subtitle ?? sectionString(section.body, 'label'),
      title: section.title,
      description: sectionDescription(section.body),
    }));
}

function galleryImages(program: ProgramWithRelations): ProgramGalleryImageValue[] {
  return program.sections
    .filter((section) => section.sectionType === 'gallery_image')
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((section) => ({
      imageUrl: sectionString(section.body, 'imageUrl'),
      imageId: section.imageId,
    }))
    .filter((item) => item.imageUrl || item.imageId);
}

function overviewImageUrl(program: ProgramWithRelations) {
  const section = program.sections.find((item) => item.sectionType === 'overview_media');

  return section ? sectionString(section.body, 'imageUrl') : '';
}

function overviewImageId(program: ProgramWithRelations) {
  const section = program.sections.find((item) => item.sectionType === 'overview_media');

  return section?.imageId ?? '';
}

function learningApproachText(program: ProgramWithRelations, key: 'description' | 'imageUrl') {
  if (!program.learningApproach || typeof program.learningApproach !== 'object') {
    return '';
  }

  const record = program.learningApproach as Record<string, unknown>;

  const value = record[key];
  return typeof value === 'string' ? value : '';
}

function learningApproachImageId(program: ProgramWithRelations) {
  if (!program.learningApproach || typeof program.learningApproach !== 'object') {
    return '';
  }

  const value = (program.learningApproach as Record<string, unknown>).imageId;
  return typeof value === 'string' ? value : '';
}

function learningApproachHighlights(program: ProgramWithRelations): ProgramTextItemValue[] {
  if (!program.learningApproach || typeof program.learningApproach !== 'object') {
    return [];
  }

  const highlights = (program.learningApproach as Record<string, unknown>).highlights;

  if (!Array.isArray(highlights)) {
    return [];
  }

  return highlights
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return { title: '', description: '' };
      }

      const highlight = item as Record<string, unknown>;
      return {
        title: typeof highlight.title === 'string' ? highlight.title : '',
        description: typeof highlight.description === 'string' ? highlight.description : '',
      };
    })
    .filter((item) => item.title);
}

export function ProgramForm({ action, program, campuses, media, error }: ProgramFormProps) {
  const isPublished = program.status === ContentStatus.PUBLISHED;
  const campusIds = new Set(program.campuses.map((item) => item.campusId));

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Program Details</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="name">
              Name
            </label>
            <input
              className={fieldClassName()}
              defaultValue={program.name}
              id="name"
              maxLength={180}
              name="name"
              required
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="slug">
              Slug
            </label>
            <input
              className={fieldClassName()}
              defaultValue={program.slug}
              id="slug"
              maxLength={140}
              name="slug"
              required
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="label">
              Label
            </label>
            <input className={fieldClassName()} defaultValue={program.label ?? ''} id="label" name="label" />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="ageRange">
              Age Range
            </label>
            <input className={fieldClassName()} defaultValue={program.ageRange ?? ''} id="ageRange" name="ageRange" />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="gradeRange">
              Grade Range
            </label>
            <input className={fieldClassName()} defaultValue={program.gradeRange ?? ''} id="gradeRange" name="gradeRange" />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="sortOrder">
              Sort Order
            </label>
            <input className={fieldClassName()} defaultValue={program.sortOrder} id="sortOrder" name="sortOrder" type="number" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="summary">
              Summary
            </label>
            <textarea
              className={`${fieldClassName()} min-h-24`}
              defaultValue={program.summary}
              id="summary"
              maxLength={420}
              name="summary"
              required
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="overview">
              Overview
            </label>
            <textarea
              className={`${fieldClassName()} min-h-36`}
              defaultValue={textFromJson(program.overview)}
              id="overview"
              name="overview"
            />
          </div>

          <div className="lg:col-span-2">
            <MediaPicker
              helperText="Choose the overview image from the media library."
              initialMedia={media}
              label="Overview Image"
              legacyUrlName="overviewImageUrl"
              legacyUrlValue={overviewImageUrl(program)}
              name="overviewImageId"
              value={overviewImageId(program)}
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Page Sections</h2>
        <div className="mt-5 grid gap-5">
          <ProgramPageSectionsEditor
            benefits={jsonTextItems(program.benefits)}
            curriculumHighlights={cardSectionItems(program, 'learning_area')}
            galleryImages={galleryImages(program)}
            learningApproachHighlights={learningApproachHighlights(program)}
            levels={levelsItems(program)}
            media={media}
            milestones={milestonesItems(program)}
            standards={jsonTextItems(program.standards)}
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-2">
              <label className={labelClassName()} htmlFor="learningApproachDescription">
                Learning Approach Description
              </label>
              <textarea
                className={`${fieldClassName()} min-h-28`}
                defaultValue={learningApproachText(program, 'description')}
                id="learningApproachDescription"
                name="learningApproachDescription"
              />
            </div>

            <MediaPicker
              helperText="Choose the learning approach image from the media library."
              initialMedia={media}
              label="Learning Approach Image"
              legacyUrlName="learningApproachImageUrl"
              legacyUrlValue={learningApproachText(program, 'imageUrl')}
              name="learningApproachImageId"
              value={learningApproachImageId(program)}
            />
          </div>

        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">CTA And Image</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="ctaText">
              CTA Text
            </label>
            <input className={fieldClassName()} defaultValue={program.ctaText ?? ''} id="ctaText" name="ctaText" />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="ctaUrl">
              CTA URL
            </label>
            <input className={fieldClassName()} defaultValue={program.ctaUrl ?? ''} id="ctaUrl" name="ctaUrl" placeholder="/contact" />
          </div>

          <MediaPicker initialMedia={media} label="Featured Image" name="featuredImageId" value={program.featuredImageId ?? ''} />

          <MediaPicker
            initialMedia={media}
            label="Download Brochure"
            mode="document"
            name="brochureMediaId"
            status="any"
            value={program.brochureMediaId ?? ''}
          />
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Related Campuses</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {campuses.length === 0 ? (
            <p className="text-sm text-[#607268]">No campuses are available yet.</p>
          ) : (
            campuses.map((campus) => (
              <label
                className="flex items-center gap-3 rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3 text-sm font-semibold text-[#0f3d2e]"
                key={campus.id}
              >
                <input
                  className="h-4 w-4 accent-[#00502e]"
                  defaultChecked={campusIds.has(campus.id)}
                  name="campusIds"
                  type="checkbox"
                  value={campus.id}
                />
                <span>
                  {campus.name}
                  <span className="ml-2 text-xs font-medium text-[#607268]">
                    ({campus.city ?? campus.status.toLowerCase()})
                  </span>
                </span>
              </label>
            ))
          )}
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">
          Status: <span className="font-semibold text-[#0f3d2e]">{programStatusLabel(program.status ?? ContentStatus.DRAFT)}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
            href="/admin/programs"
          >
            Cancel
          </Link>
          <ProgramSubmitButton value="draft">
            {isPublished ? 'Save Changes' : 'Save Draft'}
          </ProgramSubmitButton>
          <ProgramSubmitButton value="publish" variant="primary">
            Publish
          </ProgramSubmitButton>
        </div>
      </div>
    </form>
  );
}
