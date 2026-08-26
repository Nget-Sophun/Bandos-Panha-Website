import Link from 'next/link';

import { ContentStatus, type Campus, type Media, type Program } from '../../../../../generated/prisma/client';
import { MediaPicker } from '@/components/admin/MediaPicker';
import {
  campusHighlightIconOptions,
  campusHighlightsFromJson,
  campusStatusLabel,
  facilitiesFromJson,
  quickFactFromJson,
  textFromJson,
} from '@/lib/campuses';
import { CampusSubmitButton } from './CampusSubmitButton';

type CampusWithRelations = Campus & {
  programs: { programId: string }[];
  media: { mediaId: string; role: string }[];
};

type CampusFormProps = {
  action: string;
  campus?: CampusWithRelations | null;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'url' | 'status' | 'role'>[];
  programs: Pick<Program, 'id' | 'name' | 'slug' | 'status'>[];
  error?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function selectedProgramIds(campus?: CampusWithRelations | null) {
  return new Set(campus?.programs.map((item) => item.programId) ?? []);
}

function selectedGalleryMediaIds(campus?: CampusWithRelations | null) {
  return new Set(campus?.media.filter((item) => item.role === 'gallery').map((item) => item.mediaId) ?? []);
}

export function CampusForm({ action, campus, media, programs, error }: CampusFormProps) {
  const isPublished = campus?.status === ContentStatus.PUBLISHED;
  const programIds = selectedProgramIds(campus);
  const galleryMediaIds = selectedGalleryMediaIds(campus);
  const campusHighlights = campusHighlightsFromJson(campus?.quickFacts);

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Campus Details</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="name">
              Campus Name
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.name ?? ''}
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
              defaultValue={campus?.slug ?? ''}
              id="slug"
              maxLength={140}
              name="slug"
              placeholder="auto-generated from name if blank"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="campusNumber">
              Campus Number
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.campusNumber ?? ''}
              id="campusNumber"
              min={1}
              name="campusNumber"
              type="number"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="label">
              Label
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.label ?? ''}
              id="label"
              name="label"
              placeholder="Main Campus"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="sortOrder">
              Sort Order
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.sortOrder ?? 0}
              id="sortOrder"
              name="sortOrder"
              type="number"
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="summary">
              Summary
            </label>
            <textarea
              className={`${fieldClassName()} min-h-24`}
              defaultValue={campus?.summary ?? ''}
              id="summary"
              maxLength={360}
              name="summary"
              required
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="description">
              Description
            </label>
            <textarea
              className={`${fieldClassName()} min-h-32`}
              defaultValue={textFromJson(campus?.description)}
              id="description"
              name="description"
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Location And Contact</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="address">
              Address
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.address ?? ''}
              id="address"
              name="address"
              required
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="city">
              City
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.city ?? ''}
              id="city"
              name="city"
              required
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="province">
              Province
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.province ?? ''}
              id="province"
              name="province"
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="mapUrl">
              Map URL
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.mapUrl ?? ''}
              id="mapUrl"
              name="mapUrl"
              placeholder="https://maps.google.com/..."
              type="url"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="phone">
              Phone
            </label>
            <input className={fieldClassName()} defaultValue={campus?.phone ?? ''} id="phone" name="phone" />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="email">
              Email
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.email ?? ''}
              id="email"
              name="email"
              type="email"
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="hours">
              Hours
            </label>
            <input
              className={fieldClassName()}
              defaultValue={campus?.hours ?? ''}
              id="hours"
              name="hours"
              placeholder="Mon - Sat: 8AM - 5PM"
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Quick Facts</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {[
            ['badge', 'Badge'],
            ['capacity', 'Capacity'],
            ['grades', 'Grades'],
            ['labs', 'Labs'],
            ['resources', 'Resources'],
            ['focus', 'Focus'],
          ].map(([key, label]) => (
            <div className="space-y-2" key={key}>
              <label className={labelClassName()} htmlFor={key}>
                {label}
              </label>
              <input
                className={fieldClassName()}
                defaultValue={quickFactFromJson(campus?.quickFacts, key)}
                id={key}
                name={key}
              />
            </div>
          ))}

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="facilities">
              Facilities
            </label>
            <textarea
              className={`${fieldClassName()} min-h-28`}
              defaultValue={facilitiesFromJson(campus?.facilities).join('\n')}
              id="facilities"
              name="facilities"
              placeholder="One facility per line"
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-bold text-[#0f3d2e]">Campus Highlight Cards</h2>
          <p className="text-sm text-[#607268]">
            Manage the four cards shown in the campus page highlight section.
          </p>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {campusHighlights.map((highlight, index) => {
            const titleId = `highlightTitle-${index}`;
            const descriptionId = `highlightDescription-${index}`;
            const iconId = `highlightIconKey-${index}`;

            return (
              <div className="rounded-md border border-[#edf3ef] bg-[#f8faf9] p-4" key={`${highlight.title}-${index}`}>
                <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
                  <div className="space-y-2">
                    <label className={labelClassName()} htmlFor={iconId}>
                      Icon
                    </label>
                    <select
                      className={fieldClassName()}
                      defaultValue={highlight.iconKey}
                      id={iconId}
                      name="highlightIconKey"
                    >
                      {campusHighlightIconOptions.map((option) => (
                        <option key={option.key} value={option.key}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className={labelClassName()} htmlFor={titleId}>
                      Title
                    </label>
                    <input
                      className={fieldClassName()}
                      defaultValue={highlight.title}
                      id={titleId}
                      maxLength={80}
                      name="highlightTitle"
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <label className={labelClassName()} htmlFor={descriptionId}>
                      Description
                    </label>
                    <textarea
                      className={`${fieldClassName()} min-h-20`}
                      defaultValue={highlight.description}
                      id={descriptionId}
                      maxLength={180}
                      name="highlightDescription"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Programs</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {programs.length === 0 ? (
            <p className="text-sm text-[#607268]">No programs are available yet.</p>
          ) : (
            programs.map((program) => (
              <label
                className="flex items-center gap-3 rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3 text-sm font-semibold text-[#0f3d2e]"
                key={program.id}
              >
                <input
                  className="h-4 w-4 accent-[#00502e]"
                  defaultChecked={programIds.has(program.id)}
                  name="programIds"
                  type="checkbox"
                  value={program.id}
                />
                <span>
                  {program.name}
                  <span className="ml-2 text-xs font-medium text-[#607268]">({program.status.toLowerCase()})</span>
                </span>
              </label>
            ))
          )}
        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Images And Gallery</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <MediaPicker initialMedia={media} label="Featured Image" name="featuredImageId" value={campus?.featuredImageId ?? ''} />

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="externalFeaturedImageUrl">
              Add Featured Image URL
            </label>
            <input
              className={fieldClassName()}
              id="externalFeaturedImageUrl"
              name="externalFeaturedImageUrl"
              placeholder="https://..."
              type="url"
            />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="externalGalleryImageUrls">
              Add Gallery Image URLs
            </label>
            <textarea
              className={`${fieldClassName()} min-h-24`}
              id="externalGalleryImageUrls"
              name="externalGalleryImageUrls"
              placeholder="One image URL per line"
            />
          </div>

          <div className="space-y-3 lg:col-span-2">
            <p className={labelClassName()}>Gallery Media</p>
            <div className="grid max-h-96 gap-3 overflow-y-auto rounded-md border border-[#edf3ef] bg-[#fbfcfb] p-3 md:grid-cols-2">
              {media.length === 0 ? (
                <p className="text-sm text-[#607268]">No media records available.</p>
              ) : (
                media.map((item) => (
                  <label
                    className="flex items-start gap-3 rounded-md border border-[#edf3ef] bg-white px-4 py-3 text-sm text-[#0f3d2e]"
                    key={item.id}
                  >
                    <input
                      className="mt-1 h-4 w-4 accent-[#00502e]"
                      defaultChecked={galleryMediaIds.has(item.id)}
                      name="galleryMediaIds"
                      type="checkbox"
                      value={item.id}
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{item.displayName ?? item.fileName}</span>
                      <span className="block truncate text-xs text-[#607268]">{item.role ?? 'media'}</span>
                    </span>
                  </label>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">
          Status: <span className="font-semibold text-[#0f3d2e]">{campusStatusLabel(campus?.status ?? ContentStatus.DRAFT)}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
            href="/admin/campuses"
          >
            Cancel
          </Link>
          <CampusSubmitButton value="draft">
            {isPublished ? 'Save Changes' : 'Save Draft'}
          </CampusSubmitButton>
          <CampusSubmitButton value="publish" variant="primary">
            Publish
          </CampusSubmitButton>
        </div>
      </div>
    </form>
  );
}
