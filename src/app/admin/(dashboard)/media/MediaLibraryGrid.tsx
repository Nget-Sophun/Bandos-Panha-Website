'use client';

import { FileText, Save, Trash2, X } from 'lucide-react';
import { useState } from 'react';

type MediaFolderOption = {
  id: string;
  name: string;
};

type MediaLibraryItem = {
  id: string;
  fileName: string;
  displayName: string | null;
  url: string;
  mimeType: string;
  sizeBytes: number | null;
  width: number | null;
  height: number | null;
  storageProvider: string;
  status: string;
  folderId: string | null;
  altText: string | null;
  caption: string | null;
  credit: string | null;
  tags: string[];
  usageCount: number;
  usages: string[];
};

type MediaLibraryGridProps = {
  currentPath: string;
  folders: MediaFolderOption[];
  items: MediaLibraryItem[];
  view: 'grid' | 'list';
};

const statusOptions = [
  ['APPROVED', 'Approved'],
  ['DRAFT', 'Draft'],
  ['ARCHIVED', 'Archived'],
] as const;

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function labelClassName() {
  return 'block text-sm font-semibold text-[#0f3d2e]';
}

function formatBytes(value: number | null) {
  if (!value) {
    return 'Unknown size';
  }

  if (value < 1024 * 1024) {
    return `${Math.max(1, Math.round(value / 1024))} KB`;
  }

  return `${(value / 1024 / 1024).toFixed(1)} MB`;
}

function itemTitle(item: MediaLibraryItem) {
  return item.displayName || item.fileName;
}

function isImage(item: MediaLibraryItem) {
  return item.mimeType.startsWith('image/');
}

export function MediaLibraryGrid({ currentPath, folders, items, view }: MediaLibraryGridProps) {
  const [editingItem, setEditingItem] = useState<MediaLibraryItem | null>(null);

  return (
    <>
      <div className={view === 'grid' ? 'grid gap-5 sm:grid-cols-2 2xl:grid-cols-3' : 'space-y-4'}>
        {items.map((item) => (
          <article className="overflow-hidden rounded-lg border border-[#d9e5de] bg-white shadow-sm" key={item.id}>
            <div className={view === 'grid' ? 'flex h-64 items-center justify-center bg-[#edf3ef]' : 'grid md:grid-cols-[220px_1fr]'}>
              <div className={view === 'grid' ? 'flex h-full w-full items-center justify-center' : 'flex min-h-44 items-center justify-center bg-[#edf3ef]'}>
                {isImage(item) ? (
                  <img alt={item.altText ?? itemTitle(item)} className="h-full w-full object-cover" src={item.url} />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-[#0f3d2e]">
                    <FileText className="h-12 w-12" />
                    <span className="text-xs font-bold uppercase tracking-[0.12em]">PDF</span>
                  </div>
                )}
              </div>
              <div className={view === 'grid' ? 'border-t border-[#edf3ef] p-4' : 'flex flex-col justify-between p-4'}>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-[#0f3d2e]">{itemTitle(item)}</h2>
                  <p className="mt-1 truncate text-xs text-[#607268]">{item.fileName}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    className="flex-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                    onClick={() => setEditingItem(item)}
                    type="button"
                  >
                    Edit
                  </button>
                  <form
                    action={`/api/admin/media/${item.id}?returnTo=${encodeURIComponent(currentPath)}`}
                    className="flex-1"
                    method="POST"
                    onSubmit={(event) => {
                      if (item.usageCount > 0 && !window.confirm(`This media item is used in ${item.usageCount} place${item.usageCount === 1 ? '' : 's'}. Delete it anyway?`)) {
                        event.preventDefault();
                      }
                    }}
                  >
                    <input name="_action" type="hidden" value="delete" />
                    {item.usageCount > 0 ? <input name="confirmDelete" type="hidden" value="yes" /> : null}
                    <button className="w-full rounded-md border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-[#8a2f22] transition hover:bg-red-50" type="submit">
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {editingItem ? (
        <div className="fixed inset-0 z-50 overflow-hidden bg-[#10231b]/45" role="dialog" aria-modal="true">
          <button className="absolute inset-0 h-full w-full cursor-default" onClick={() => setEditingItem(null)} type="button" aria-label="Close edit panel" />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="flex items-start justify-between gap-4 border-b border-[#edf3ef] px-5 py-4">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold text-[#0f3d2e]">Edit Media</h2>
                <p className="mt-1 truncate text-sm text-[#607268]">{itemTitle(editingItem)}</p>
              </div>
              <button className="rounded-md border border-[#c8d8ce] p-2 text-[#0f3d2e]" onClick={() => setEditingItem(null)} type="button" title="Close">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="bg-[#edf3ef]">
                {isImage(editingItem) ? (
                  <img alt={editingItem.altText ?? itemTitle(editingItem)} className="h-64 w-full object-cover" src={editingItem.url} />
                ) : (
                  <div className="flex h-64 flex-col items-center justify-center gap-3 text-[#0f3d2e]">
                    <FileText className="h-14 w-14" />
                    <span className="text-xs font-bold uppercase tracking-[0.12em]">PDF</span>
                  </div>
                )}
              </div>

              <form action={`/api/admin/media/${editingItem.id}?returnTo=${encodeURIComponent(currentPath)}`} className="space-y-5 p-5" method="POST">
                <div className="rounded-md bg-[#f8faf9] px-3 py-2 text-xs leading-5 text-[#607268]">
                  {editingItem.fileName} / {formatBytes(editingItem.sizeBytes)}
                  {editingItem.width && editingItem.height ? ` / ${editingItem.width}x${editingItem.height}` : ''} / {editingItem.storageProvider}
                </div>

                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`displayName-${editingItem.id}`}>Display Name</label>
                  <input className={fieldClassName()} defaultValue={editingItem.displayName ?? ''} id={`displayName-${editingItem.id}`} maxLength={180} name="displayName" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className={labelClassName()} htmlFor={`status-${editingItem.id}`}>Status</label>
                    <select className={fieldClassName()} defaultValue={editingItem.status} id={`status-${editingItem.id}`} name="status">
                      {statusOptions.map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className={labelClassName()} htmlFor={`folder-${editingItem.id}`}>Folder</label>
                    <select className={fieldClassName()} defaultValue={editingItem.folderId ?? ''} id={`folder-${editingItem.id}`} name="folderId">
                      <option value="">No folder</option>
                      {folders.map((folder) => (
                        <option key={folder.id} value={folder.id}>{folder.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`tags-${editingItem.id}`}>Tags</label>
                  <input className={fieldClassName()} defaultValue={editingItem.tags.join(', ')} id={`tags-${editingItem.id}`} name="tags" />
                </div>

                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`altText-${editingItem.id}`}>Alt Text</label>
                  <input className={fieldClassName()} defaultValue={editingItem.altText ?? ''} id={`altText-${editingItem.id}`} maxLength={240} name="altText" />
                </div>

                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`caption-${editingItem.id}`}>Caption</label>
                  <input className={fieldClassName()} defaultValue={editingItem.caption ?? ''} id={`caption-${editingItem.id}`} maxLength={320} name="caption" />
                </div>

                <div className="space-y-2">
                  <label className={labelClassName()} htmlFor={`credit-${editingItem.id}`}>Credit</label>
                  <input className={fieldClassName()} defaultValue={editingItem.credit ?? ''} id={`credit-${editingItem.id}`} maxLength={180} name="credit" />
                </div>

                <div className="rounded-md bg-[#f8faf9] px-3 py-2 text-xs leading-5 text-[#607268]">
                  Used in {editingItem.usageCount} place{editingItem.usageCount === 1 ? '' : 's'}
                  {editingItem.usages.length > 0 ? `: ${editingItem.usages.join(', ')}` : ''}
                </div>

                {editingItem.usageCount > 0 ? (
                  <label className="flex items-center gap-2 text-xs font-semibold text-amber-700">
                    <input className="h-4 w-4 accent-[#00502e]" name="confirmArchive" type="checkbox" value="yes" />
                    Confirm archive if this used item is being archived
                  </label>
                ) : null}

                <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf3ef] bg-white px-5 py-4">
                  <a className="text-sm font-semibold text-[#00502e] hover:underline" href={editingItem.url} rel="noreferrer" target="_blank">Open file</a>
                  <div className="flex gap-2">
                    <button className="rounded-md border border-[#c8d8ce] bg-white px-4 py-2 text-sm font-semibold text-[#0f3d2e]" onClick={() => setEditingItem(null)} type="button">
                      Cancel
                    </button>
                    <button className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white" type="submit">
                      <Save className="h-4 w-4" />
                      Save
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
