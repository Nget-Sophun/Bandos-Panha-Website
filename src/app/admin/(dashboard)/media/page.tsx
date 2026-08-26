import type { Metadata } from 'next';
import Link from 'next/link';
import { Grid2X2, Image, List, Search, Trash2 } from 'lucide-react';

import { MediaStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { listMedia, listMediaFolders, listMediaTags, parseMediaListParams } from '@/lib/media';
import { MediaLibraryGrid } from './MediaLibraryGrid';
import { MediaUploadButton } from './MediaUploadButton';

export const metadata: Metadata = {
  title: 'Admin Media',
};

type AdminMediaPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function fieldClassName() {
  return 'w-full rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-sm text-[#10231b] outline-none transition focus:border-[#00502e] focus:ring-2 focus:ring-[#00502e]/20';
}

function queryWith(params: URLSearchParams, values: Record<string, string | number | null>) {
  const next = new URLSearchParams(params);

  for (const [key, value] of Object.entries(values)) {
    if (value === null || value === '') {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
  }

  return `/admin/media?${next.toString()}`;
}

export default async function AdminMediaPage({ searchParams }: AdminMediaPageProps) {
  const rawParams = (await searchParams) ?? {};
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(rawParams)) {
    const first = firstParam(value);

    if (first) {
      params.set(key, first);
    }
  }

  const filters = parseMediaListParams(params);
  const view = firstParam(rawParams.view) === 'list' ? 'list' : 'grid';
  const [mediaResult, folders, tags] = await Promise.all([
    listMedia(filters),
    listMediaFolders(),
    listMediaTags(),
  ]);
  const currentPath = `/admin/media?${params.toString()}`;
  const mediaItems = mediaResult.items.map((item) => ({
    id: item.id,
    fileName: item.fileName,
    displayName: item.displayName,
    url: item.url,
    mimeType: item.mimeType,
    sizeBytes: item.sizeBytes ? Number(item.sizeBytes) : null,
    width: item.width,
    height: item.height,
    storageProvider: item.storageProvider,
    status: item.status,
    folderId: item.folderId,
    altText: item.altText,
    caption: item.caption,
    credit: item.credit,
    tags: item.tags.map((tagOnMedia) => tagOnMedia.tag.name),
    usageCount: item.usages.length,
    usages: item.usages.map((usage) => `${usage.entityType}.${usage.fieldName}`),
  }));
  const folderOptions = folders.map((folder) => ({
    id: folder.id,
    name: folder.name,
  }));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Browse, search, organize, edit, and reuse approved school images and documents from one compact library."
        title="Media Library"
      />

      {firstParam(rawParams.error) ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {firstParam(rawParams.error)}
        </div>
      ) : null}

      <AdminCard className="p-5">
        <MediaUploadButton
          action={`/api/admin/media?returnTo=${encodeURIComponent(currentPath)}`}
          folders={folderOptions}
          initialFolderId={filters.folderId}
        />
      </AdminCard>

      <div className="grid gap-5 xl:grid-cols-[260px_1fr]">
        <aside className="space-y-4">
          <AdminCard className="p-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.08em] text-[#0f3d2e]">Folders</h2>
            <div className="mt-4 space-y-2">
              <Link className={`block rounded-md px-3 py-2 text-sm font-semibold ${!filters.folderId ? 'bg-[#e6f0ea] text-[#00502e]' : 'text-[#607268] hover:bg-[#f5f8f6]'}`} href={queryWith(params, { folderId: null, page: 1 })}>
                All media
              </Link>
              {folders.map((folder) => (
                <div className={`flex items-center gap-1 rounded-md ${filters.folderId === folder.id ? 'bg-[#e6f0ea]' : 'hover:bg-[#f5f8f6]'}`} key={folder.id}>
                  <Link className={`flex min-w-0 flex-1 items-center justify-between px-3 py-2 text-sm font-semibold ${filters.folderId === folder.id ? 'text-[#00502e]' : 'text-[#607268]'}`} href={queryWith(params, { folderId: folder.id, page: 1 })}>
                    <span className="truncate">{folder.name}</span>
                    <span className="ml-2 text-xs">{folder._count.media}</span>
                  </Link>
                  <form action={`/api/admin/media/folders/${folder.id}?returnTo=${encodeURIComponent(queryWith(params, { folderId: null, page: 1 }))}`} method="POST">
                    <button className="mr-1 rounded-md p-2 text-[#8a2f22] transition hover:bg-red-50" title={`Remove ${folder.name} folder`} type="submit">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              ))}
            </div>
            <form action="/api/admin/media/folders" className="mt-4 flex gap-2" method="POST">
              <input aria-label="New folder name" className={fieldClassName()} name="name" placeholder="New folder" />
              <button className="rounded-md border border-[#c8d8ce] px-3 text-sm font-semibold text-[#0f3d2e]" type="submit">Add</button>
            </form>
          </AdminCard>
        </aside>

        <section className="space-y-5">
          <AdminCard className="p-4">
            <form className="grid gap-3 lg:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))_auto]" method="GET">
              <input name="view" type="hidden" value={view} />
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#607268]" />
                <input className={`${fieldClassName()} pl-9`} defaultValue={filters.q ?? ''} name="q" placeholder="Search media" />
              </div>
              <select className={fieldClassName()} defaultValue={filters.status ?? 'any'} name="status">
                <option value="any">Any status</option>
                <option value={MediaStatus.APPROVED}>Approved</option>
                <option value={MediaStatus.DRAFT}>Draft</option>
                <option value={MediaStatus.ARCHIVED}>Archived</option>
              </select>
              <select className={fieldClassName()} defaultValue={filters.kind ?? 'all'} name="kind">
                <option value="all">All types</option>
                <option value="image">Images</option>
                <option value="document">Documents</option>
              </select>
              <select className={fieldClassName()} defaultValue={filters.tag ?? ''} name="tag">
                <option value="">Any tag</option>
                {tags.map((tag) => (
                  <option key={tag.id} value={tag.slug}>{tag.name}</option>
                ))}
              </select>
              <select className={fieldClassName()} defaultValue={filters.sort ?? 'newest'} name="sort">
                <option value="newest">Newest</option>
                <option value="updated">Recently updated</option>
                <option value="oldest">Oldest</option>
                <option value="name">Name</option>
                <option value="size">Size</option>
              </select>
              <button className="rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold text-white" type="submit">Filter</button>
            </form>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#edf3ef] pt-4">
              <p className="text-sm text-[#607268]">{mediaResult.total} item{mediaResult.total === 1 ? '' : 's'} found</p>
              <div className="flex gap-2">
                <Link className={`rounded-md border px-3 py-2 ${view === 'grid' ? 'border-[#00502e] text-[#00502e]' : 'border-[#c8d8ce] text-[#607268]'}`} href={queryWith(params, { view: 'grid' })} title="Grid view">
                  <Grid2X2 className="h-4 w-4" />
                </Link>
                <Link className={`rounded-md border px-3 py-2 ${view === 'list' ? 'border-[#00502e] text-[#00502e]' : 'border-[#c8d8ce] text-[#607268]'}`} href={queryWith(params, { view: 'list' })} title="List view">
                  <List className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </AdminCard>

          {mediaResult.items.length === 0 ? (
            <EmptyState description="Upload media or loosen your filters to find existing files." icon={Image} title="No matching media" />
          ) : (
            <MediaLibraryGrid currentPath={currentPath} folders={folderOptions} items={mediaItems} view={view} />
          )}

          <div className="flex items-center justify-between">
            <Link className={`rounded-md border border-[#c8d8ce] px-4 py-2 text-sm font-semibold ${mediaResult.page <= 1 ? 'pointer-events-none opacity-50' : ''}`} href={queryWith(params, { page: mediaResult.page - 1 })}>
              Previous
            </Link>
            <span className="text-sm text-[#607268]">Page {mediaResult.page} of {mediaResult.pageCount}</span>
            <Link className={`rounded-md border border-[#c8d8ce] px-4 py-2 text-sm font-semibold ${mediaResult.page >= mediaResult.pageCount ? 'pointer-events-none opacity-50' : ''}`} href={queryWith(params, { page: mediaResult.page + 1 })}>
              Next
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
