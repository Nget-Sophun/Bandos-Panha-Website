import Link from 'next/link';

import { ContentStatus, type Media, type Policy } from '../../../../../generated/prisma/client';
import { statusLabel, textFromJson } from '@/lib/about-content';
import { AdminSubmitButton } from '@/components/admin/AdminSubmitButton';
import { MediaPicker } from '@/components/admin/MediaPicker';

type PolicyFormProps = {
  action: string;
  policy?: Policy;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'status'>[];
  error?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

export function PolicyForm({ action, policy, media, error }: PolicyFormProps) {
  const isPublished = policy?.status === ContentStatus.PUBLISHED;

  return (
    <form action={action} className="space-y-6" method="POST">
      {error ? <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      <section className="rounded-lg border border-[#d9e5de] bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#0f3d2e]">Policy Content</h2>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="title">Title</label>
            <input className={fieldClassName()} defaultValue={policy?.title ?? ''} id="title" name="title" required />
          </div>
          <div className="space-y-2">
            <label className={labelClassName()} htmlFor="slug">Slug</label>
            <input className={fieldClassName()} defaultValue={policy?.slug ?? ''} id="slug" name="slug" required />
          </div>
          <div className="lg:col-span-2">
            <MediaPicker initialMedia={media} label="Document" mode="document" name="documentMediaId" value={policy?.documentMediaId ?? ''} />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="summary">Summary</label>
            <textarea className={`${fieldClassName()} min-h-24`} defaultValue={policy?.summary ?? ''} id="summary" name="summary" />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className={labelClassName()} htmlFor="body">Body</label>
            <textarea className={`${fieldClassName()} min-h-48`} defaultValue={textFromJson(policy?.body)} id="body" name="body" />
          </div>
        </div>
      </section>
      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-[#d9e5de] bg-[#f5f8f6]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[#607268]">Status: <span className="font-semibold text-[#0f3d2e]">{policy ? statusLabel(policy.status) : 'Draft'}</span></div>
        <div className="flex flex-wrap gap-2">
          <Link className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" href="/admin/policies">Cancel</Link>
          <AdminSubmitButton value="draft">{isPublished ? 'Save Changes' : 'Save Draft'}</AdminSubmitButton>
          <AdminSubmitButton value="publish" variant="primary">Publish</AdminSubmitButton>
        </div>
      </div>
    </form>
  );
}
