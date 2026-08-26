import Link from 'next/link';

import { type Award, ContentStatus, type Media } from '../../../../../generated/prisma/client';
import { formatDateForInput, statusLabel, textFromJson } from '@/lib/about-content';
import { AdminSubmitButton } from '@/components/admin/AdminSubmitButton';
import { MediaPicker } from '@/components/admin/MediaPicker';

type AwardFormProps = {
  action: string;
  award?: Award;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'status'>[];
  error?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

export function AwardForm({ action, award, media, error }: AwardFormProps) {
  const isPublished = award?.status === ContentStatus.PUBLISHED;

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Award Details</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="title">Title</label>
            <input className={fieldClassName()} defaultValue={award?.title ?? ''} id="title" name="title" required />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="slug">Slug</label>
            <input className={fieldClassName()} defaultValue={award?.slug ?? ''} id="slug" name="slug" placeholder="auto-generated from title" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="issuer">Issuer</label>
            <input className={fieldClassName()} defaultValue={award?.issuer ?? ''} id="issuer" name="issuer" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="awardType">Award Type</label>
            <input className={fieldClassName()} defaultValue={award?.awardType ?? 'recognition'} id="awardType" name="awardType" required />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="awardDate">Award Date</label>
            <input className={fieldClassName()} defaultValue={formatDateForInput(award?.awardDate ?? null)} id="awardDate" name="awardDate" type="date" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="year">Year</label>
            <input className={fieldClassName()} defaultValue={award?.year ?? ''} id="year" name="year" type="number" />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="sortOrder">Sort Order</label>
            <input className={fieldClassName()} defaultValue={award?.sortOrder ?? 0} id="sortOrder" name="sortOrder" type="number" />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="description">Description</label>
            <textarea className={`${fieldClassName()} min-h-36`} defaultValue={textFromJson(award?.description)} id="description" name="description" />
          </div>
        </div>
      </section>
      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Image And Document</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <MediaPicker initialMedia={media} label="Image" name="mediaId" value={award?.mediaId ?? ''} />
          <MediaPicker initialMedia={media} label="Certificate Document" mode="document" name="documentMediaId" value={award?.documentMediaId ?? ''} />
        </div>
      </section>
      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">Status: <span className="font-semibold text-[#0f3d2e]">{award ? statusLabel(award.status) : 'Draft'}</span></div>
        <div className="flex flex-wrap gap-2">
          <Link className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" href="/admin/awards">Cancel</Link>
          <AdminSubmitButton value="draft">{isPublished ? 'Save Changes' : 'Save Draft'}</AdminSubmitButton>
          <AdminSubmitButton value="publish" variant="primary">Publish</AdminSubmitButton>
        </div>
      </div>
    </form>
  );
}
