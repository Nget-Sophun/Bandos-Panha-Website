'use client';

import { FilePlus2, FileUp, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import type { Media } from '../../../../../generated/prisma/client';
import { AdminSubmitButton } from '@/components/admin/AdminSubmitButton';
import { MediaPicker } from '@/components/admin/MediaPicker';

type OfficialDocumentationFormProps = {
  error?: string;
  media: Pick<Media, 'id' | 'displayName' | 'fileName' | 'url' | 'status' | 'mimeType' | 'role'>[];
  saved?: string;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

export function OfficialDocumentationForm({ error, media, saved }: OfficialDocumentationFormProps) {
  const [isMounted, setIsMounted] = useState(Boolean(error));
  const [isVisible, setIsVisible] = useState(Boolean(error));
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isMounted) {
      return;
    }

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMounted]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function openDrawer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }

    setIsMounted(true);
    requestAnimationFrame(() => setIsVisible(true));
  }

  function closeDrawer() {
    setIsVisible(false);
    closeTimerRef.current = setTimeout(() => setIsMounted(false), 300);
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-end gap-3">
        {saved ? <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Document added.</div> : null}
        <button
          className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#0f3d2e]"
          onClick={openDrawer}
          type="button"
        >
          <FilePlus2 className="h-4 w-4" />
          Add New Document
        </button>
      </div>

      {isMounted ? (
        <div
          className={`fixed inset-0 z-50 overflow-hidden bg-[#10231b]/45 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-policy-document-title"
        >
          <button aria-label="Close document panel" className="absolute inset-0 h-full w-full cursor-default" onClick={closeDrawer} type="button" />
          <aside className={`absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${isVisible ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="flex items-start justify-between gap-4 border-b border-[#edf3ef] px-5 py-4">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#0f3d2e]" id="add-policy-document-title">
                  <FileUp className="h-4 w-4" />
                  Add New Document
                </h2>
                <p className="mt-1 max-w-xl text-sm leading-6 text-[#607268]">
                  Add a document record, then choose whether it appears in policy sections, the Official Documentation area, or both.
                </p>
              </div>
              <button className="rounded-md border border-[#c8d8ce] p-2 text-[#0f3d2e]" onClick={closeDrawer} type="button" title="Close">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              {error ? <div className="mx-5 mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}

              <form action="/api/admin/policies/official-documentation" className="grid gap-5 p-5 lg:grid-cols-2" method="POST">
                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor="officialDocumentTitle">Title</label>
                  <input className={fieldClassName()} id="officialDocumentTitle" name="title" required />
                </div>
                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor="officialDocumentSlug">Slug</label>
                  <input className={fieldClassName()} id="officialDocumentSlug" name="slug" required />
                </div>
                <div className="lg:col-span-2">
                  <MediaPicker initialMedia={media} label="Document" mode="document" name="documentMediaId" required />
                </div>
                <div className="space-y-2 lg:col-span-2">
                  <label className={labelClassName()} htmlFor="officialDocumentSummary">Summary</label>
                  <textarea className={`${fieldClassName()} min-h-24`} id="officialDocumentSummary" name="summary" required />
                </div>
                <div className="space-y-3 lg:col-span-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#0f3d2e]">Display Destination</h3>
                    <p className="mt-1 text-xs leading-5 text-[#607268]">Choose where this uploaded documentation should appear on the public Policies & Terms page.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ['official', 'Official Documentation'],
                      ['general', 'General Section'],
                      ['academic', 'Academic Section'],
                      ['conduct', 'Conduct Section'],
                      ['privacy', 'Privacy Section'],
                    ].map(([value, label]) => (
                      <label className="flex items-center gap-3 rounded-md border border-[#d9e5de] bg-[#f8faf9] px-4 py-3 text-sm font-semibold text-[#0f3d2e]" key={value}>
                        <input className="h-4 w-4 accent-[#00502e]" defaultChecked={value === 'official'} name="displayDestinations" type="checkbox" value={value} />
                        {label}
                      </label>
                    ))}
                  </div>
                </div>
                <input name="body" type="hidden" value="" />
                <div className="sticky bottom-0 -mx-5 flex flex-wrap justify-end gap-2 border-t border-[#edf3ef] bg-white px-5 py-4 lg:col-span-2">
                  <button className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" onClick={closeDrawer} type="button">
                    Cancel
                  </button>
                  <AdminSubmitButton value="draft">Save Draft</AdminSubmitButton>
                  <AdminSubmitButton value="publish" variant="primary">Publish</AdminSubmitButton>
                </div>
              </form>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
