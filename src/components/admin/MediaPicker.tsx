'use client';

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Check, FileText, Image, Search, Upload, X } from 'lucide-react';

export type MediaPickerMode = 'image' | 'document' | 'all';
type MediaPickerStatus = 'DRAFT' | 'APPROVED' | 'ARCHIVED';

const mediaStatus = {
  approved: 'APPROVED',
  draft: 'DRAFT',
  archived: 'ARCHIVED',
} as const;

export type MediaPickerItem = {
  id: string;
  displayName: string | null;
  fileName: string;
  url?: string;
  status: MediaPickerStatus;
  mimeType?: string;
  role?: string | null;
};

type MediaFolderOption = {
  id: string;
  name: string;
};

type MediaTagOption = {
  id: string;
  name: string;
  slug: string;
};

type MediaPickerProps = {
  name: string;
  value?: string | null;
  label: string;
  helperText?: string;
  mode?: MediaPickerMode;
  status?: MediaPickerStatus | 'any';
  allowUpload?: boolean;
  required?: boolean;
  initialMedia: MediaPickerItem[];
  legacyUrlName?: string;
  legacyUrlValue?: string | null;
};

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function isImage(item: MediaPickerItem) {
  if (item.mimeType) {
    return item.mimeType.startsWith('image/');
  }

  return item.role === 'image' || !item.role;
}

function itemTitle(item: MediaPickerItem) {
  return item.displayName || item.fileName;
}

export function MediaPicker({
  name,
  value,
  label,
  helperText,
  mode = 'image',
  status = mediaStatus.approved,
  allowUpload = true,
  required = false,
  initialMedia,
  legacyUrlName,
  legacyUrlValue,
}: MediaPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(value ?? '');
  const [draftId, setDraftId] = useState(value ?? '');
  const [legacyUrl, setLegacyUrl] = useState(legacyUrlValue ?? '');
  const [items, setItems] = useState<MediaPickerItem[]>(initialMedia);
  const [folders, setFolders] = useState<MediaFolderOption[]>([]);
  const [tags, setTags] = useState<MediaTagOption[]>([]);
  const [query, setQuery] = useState('');
  const [folderId, setFolderId] = useState('');
  const [tag, setTag] = useState('');
  const [statusFilter, setStatusFilter] = useState<MediaPickerStatus | 'any'>(status);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedItem = useMemo(
    () => items.find((item) => item.id === selectedId) ?? initialMedia.find((item) => item.id === selectedId),
    [initialMedia, items, selectedId],
  );
  const draftItem = useMemo(
    () => items.find((item) => item.id === draftId) ?? initialMedia.find((item) => item.id === draftId),
    [draftId, initialMedia, items],
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    void Promise.all([
      fetch('/api/admin/media/folders').then((response) => response.json()),
      fetch('/api/admin/media/tags').then((response) => response.json()),
    ]).then(([folderResult, tagResult]) => {
      setFolders(folderResult.folders ?? []);
      setTags(tagResult.tags ?? []);
    });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const controller = new AbortController();
    const params = new URLSearchParams({
      format: 'json',
      kind: mode,
      status: statusFilter,
      limit: '48',
    });

    if (query) {
      params.set('q', query);
    }

    if (folderId) {
      params.set('folderId', folderId);
    }

    if (tag) {
      params.set('tag', tag);
    }

    setIsLoading(true);
    fetch(`/api/admin/media?${params.toString()}`, { signal: controller.signal })
      .then((response) => response.json())
      .then((result) => {
        setItems(result.items ?? []);
        setError('');
      })
      .catch((fetchError: unknown) => {
        if ((fetchError as { name?: string }).name !== 'AbortError') {
          setError('Unable to load media.');
        }
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [folderId, isOpen, mode, query, statusFilter, tag]);

  function openPicker() {
    setDraftId(selectedId);
    setIsOpen(true);
  }

  function selectDraft() {
    setSelectedId(draftId);
    setLegacyUrl('');
    setIsOpen(false);
  }

  function clearSelected() {
    setSelectedId('');
    setLegacyUrl('');
  }

  async function uploadFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.set('file', file);
    formData.set('status', status === 'any' ? mediaStatus.approved : status);
    formData.set('displayName', file.name.replace(/\.[^.]+$/, ''));

    if (folderId) {
      formData.set('folderId', folderId);
    }

    try {
      const response = await fetch('/api/admin/media?format=json', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? 'Upload failed.');
      }

      setItems((current) => [result.item, ...current.filter((item) => item.id !== result.item.id)]);
      setDraftId(result.item.id);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Upload failed.');
    } finally {
      setIsUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-[#0f3d2e]" htmlFor={`${name}-media-picker`}>
        {label}
      </label>
      <input id={`${name}-media-picker`} name={name} required={required} type="hidden" value={selectedId} />
      {legacyUrlName ? <input name={legacyUrlName} type="hidden" value={selectedId ? '' : legacyUrl} /> : null}
      <div className="rounded-md border border-[#d9e5de] bg-[#f8faf9] p-3">
        {selectedItem ? (
          <div className="flex items-center gap-3">
            <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#edf3ef] text-[#0f3d2e]">
              {selectedItem.url && isImage(selectedItem) ? (
                <img alt={itemTitle(selectedItem)} className="h-full w-full object-cover" src={selectedItem.url} />
              ) : (
                <FileText className="h-7 w-7" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#0f3d2e]">{itemTitle(selectedItem)}</p>
              <p className="text-xs text-[#607268]">{selectedItem.status.toLowerCase()}</p>
            </div>
            <button className="rounded-md border border-[#c8d8ce] bg-white p-2 text-[#0f3d2e]" onClick={openPicker} type="button" title="Change media">
              <Image className="h-4 w-4" />
            </button>
            <button className="rounded-md border border-[#c8d8ce] bg-white p-2 text-[#0f3d2e]" onClick={clearSelected} type="button" title="Clear media">
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-[#b8cec2] bg-white px-4 py-6 text-sm font-semibold text-[#0f3d2e]" onClick={openPicker} type="button">
            <Image className="h-4 w-4" />
            Choose media
          </button>
        )}
      </div>
      {helperText ? <p className="text-xs text-[#607268]">{helperText}</p> : null}

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#10231b]/50 p-4">
          <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#edf3ef] px-5 py-4">
              <div>
                <h2 className="text-base font-bold text-[#0f3d2e]">{label}</h2>
                <p className="text-sm text-[#607268]">{draftItem ? itemTitle(draftItem) : 'No media selected'}</p>
              </div>
              <button className="rounded-md border border-[#c8d8ce] p-2 text-[#0f3d2e]" onClick={() => setIsOpen(false)} type="button" title="Cancel">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid min-h-0 flex-1 lg:grid-cols-[1fr_260px]">
              <div className="min-h-0 overflow-y-auto p-5">
                <div className="grid gap-3 md:grid-cols-[1fr_repeat(3,minmax(0,180px))]">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#607268]" />
                    <input className={`${fieldClassName()} pl-9`} onChange={(event) => setQuery(event.target.value)} placeholder="Search media" value={query} />
                  </div>
                  <select className={fieldClassName()} onChange={(event) => setFolderId(event.target.value)} value={folderId}>
                    <option value="">Any folder</option>
                    {folders.map((folder) => (
                      <option key={folder.id} value={folder.id}>{folder.name}</option>
                    ))}
                  </select>
                  <select className={fieldClassName()} onChange={(event) => setTag(event.target.value)} value={tag}>
                    <option value="">Any tag</option>
                    {tags.map((tagOption) => (
                      <option key={tagOption.id} value={tagOption.slug}>{tagOption.name}</option>
                    ))}
                  </select>
                  <select className={fieldClassName()} onChange={(event) => setStatusFilter(event.target.value as MediaPickerStatus | 'any')} value={statusFilter}>
                    <option value="any">Any status</option>
                    <option value={mediaStatus.approved}>Approved</option>
                    <option value={mediaStatus.draft}>Draft</option>
                    <option value={mediaStatus.archived}>Archived</option>
                  </select>
                </div>

                {error ? <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div> : null}

                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <button
                      className={`overflow-hidden rounded-md border bg-white text-left transition ${draftId === item.id ? 'border-[#00502e] ring-2 ring-[#00502e]/20' : 'border-[#d9e5de] hover:border-[#00502e]'}`}
                      key={item.id}
                      onClick={() => setDraftId(item.id)}
                      type="button"
                    >
                      <div className="flex h-32 items-center justify-center bg-[#edf3ef] text-[#0f3d2e]">
                        {item.url && isImage(item) ? (
                          <img alt={itemTitle(item)} className="h-full w-full object-cover" src={item.url} />
                        ) : (
                          <FileText className="h-9 w-9" />
                        )}
                      </div>
                      <div className="p-3">
                        <p className="truncate text-sm font-semibold text-[#0f3d2e]">{itemTitle(item)}</p>
                        <p className="mt-1 text-xs text-[#607268]">{item.status.toLowerCase()}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {isLoading ? <p className="mt-4 text-sm text-[#607268]">Loading media...</p> : null}
                {!isLoading && items.length === 0 ? <p className="mt-4 text-sm text-[#607268]">No media matched your filters.</p> : null}
              </div>

              <aside className="border-t border-[#edf3ef] bg-[#f8faf9] p-5 lg:border-l lg:border-t-0">
                <div className="overflow-hidden rounded-md bg-[#edf3ef]">
                  {draftItem?.url && isImage(draftItem) ? (
                    <img alt={itemTitle(draftItem)} className="h-44 w-full object-cover" src={draftItem.url} />
                  ) : (
                    <div className="flex h-44 items-center justify-center text-[#0f3d2e]">
                      <FileText className="h-10 w-10" />
                    </div>
                  )}
                </div>
                <p className="mt-3 truncate text-sm font-bold text-[#0f3d2e]">{draftItem ? itemTitle(draftItem) : 'Nothing selected'}</p>

                {allowUpload ? (
                  <div className="mt-5">
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#b8cec2] bg-white px-4 py-3 text-sm font-semibold text-[#0f3d2e]">
                      <Upload className="h-4 w-4" />
                      {isUploading ? 'Uploading...' : 'Upload and select'}
                      <input
                        ref={fileInputRef}
                        accept={mode === 'document' ? '.pdf,application/pdf' : mode === 'image' ? '.avif,.gif,.jpeg,.jpg,.png,.webp,image/avif,image/gif,image/jpeg,image/png,image/webp' : '.avif,.gif,.jpeg,.jpg,.png,.webp,.pdf,image/avif,image/gif,image/jpeg,image/png,image/webp,application/pdf'}
                        className="sr-only"
                        disabled={isUploading}
                        onChange={uploadFile}
                        type="file"
                      />
                    </label>
                  </div>
                ) : null}
              </aside>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#edf3ef] px-5 py-4">
              <button className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" onClick={() => setDraftId('')} type="button">
                Clear
              </button>
              <div className="flex gap-2">
                <button className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" onClick={() => setIsOpen(false)} type="button">
                  Cancel
                </button>
                <button className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white" onClick={selectDraft} type="button">
                  <Check className="h-4 w-4" />
                  Select
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
