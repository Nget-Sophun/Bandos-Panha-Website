import Link from 'next/link';

import { ContentStatus, type Media, type NewsArticle } from '../../../../../generated/prisma/client';
import { MediaPicker } from '@/components/admin/MediaPicker';
import { bodyJsonToText, newsCategories, nextStatusLabel } from '@/lib/news';
import { NewsLanguageFields } from './NewsLanguageFields';
import { NewsSubmitButton } from './NewsSubmitButton';

type NewsArticleFormProps = {
  action: string;
  article?: NewsArticle | null;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'url' | 'status'>[];
  error?: string;
};

function formatDateInput(value: Date | null | undefined) {
  return value ? value.toISOString().slice(0, 10) : '';
}

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

export function NewsArticleForm({ action, article, media, error }: NewsArticleFormProps) {
  const isPublished = article?.status === ContentStatus.PUBLISHED;

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <NewsLanguageFields
        english={{
          title: article?.title ?? '',
          summary: article?.summary ?? '',
          body: bodyJsonToText(article?.body),
          seoTitle: article?.seoTitle ?? '',
          seoDescription: article?.seoDescription ?? '',
        }}
        khmer={{
          title: article?.titleKm ?? '',
          summary: article?.summaryKm ?? '',
          body: bodyJsonToText(article?.bodyKm),
          seoTitle: article?.seoTitleKm ?? '',
          seoDescription: article?.seoDescriptionKm ?? '',
        }}
      />

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Article Settings</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="slug">
              Slug
            </label>
            <input
              className={fieldClassName()}
              defaultValue={article?.slug ?? ''}
              id="slug"
              maxLength={140}
              name="slug"
              placeholder="auto-generated from title if blank"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="category">
              Category
            </label>
            <select
              className={fieldClassName()}
              defaultValue={article?.category ?? 'news'}
              id="category"
              name="category"
              required
            >
              {newsCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

        </div>
      </section>

      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Publishing Details</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="authorName">
              Author
            </label>
            <input
              className={fieldClassName()}
              defaultValue={article?.authorName ?? ''}
              id="authorName"
              name="authorName"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="department">
              Department
            </label>
            <input
              className={fieldClassName()}
              defaultValue={article?.department ?? ''}
              id="department"
              name="department"
            />
          </div>

          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="eventDate">
              Event Date
            </label>
            <input
              className={fieldClassName()}
              defaultValue={formatDateInput(article?.eventDate)}
              id="eventDate"
              name="eventDate"
              type="date"
            />
          </div>

          <MediaPicker initialMedia={media} label="Featured Image" name="featuredImageId" value={article?.featuredImageId ?? ''} />

          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="externalImageUrl">
              Add External Image URL
            </label>
            <input
              className={fieldClassName()}
              id="externalImageUrl"
              name="externalImageUrl"
              placeholder="https://..."
              type="url"
            />
          </div>

          <label className="flex items-center gap-3 rounded-md border border-[#edf3ef] bg-[#f8faf9] px-4 py-3 text-sm font-semibold text-[#0f3d2e]">
            <input
              className="h-4 w-4 accent-[#00502e]"
              defaultChecked={article?.isFeatured ?? false}
              name="isFeatured"
              type="checkbox"
            />
            Feature this item
          </label>
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">
          Status: <span className="font-semibold text-[#0f3d2e]">{nextStatusLabel(article?.status ?? ContentStatus.DRAFT)}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
            href="/admin/news"
          >
            Cancel
          </Link>
          <NewsSubmitButton value="draft">
            {isPublished ? 'Save Changes' : 'Save Draft'}
          </NewsSubmitButton>
          <NewsSubmitButton value="publish" variant="primary">
            Publish
          </NewsSubmitButton>
        </div>
      </div>
    </form>
  );
}
