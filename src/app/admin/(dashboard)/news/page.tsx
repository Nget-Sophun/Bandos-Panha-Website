import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, CheckCircle2, EyeOff, Plus, Search } from 'lucide-react';

import { ContentStatus } from '../../../../../generated/prisma/client';
import { AdminCard } from '@/components/admin/AdminCard';
import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { EmptyState } from '@/components/admin/EmptyState';
import { hasPermission, permissionKeys, requireAdminUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { nextStatusLabel } from '@/lib/news';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin News',
};

type AdminNewsPageProps = {
  searchParams?: Promise<{
    error?: string;
    status?: string;
  }>;
};

function statusBadgeClassName(status: ContentStatus) {
  switch (status) {
    case ContentStatus.PUBLISHED:
      return 'bg-[#e6f0ea] text-[#00502e]';
    case ContentStatus.REVIEW:
      return 'bg-[#f1e8d0] text-[#765f2d]';
    case ContentStatus.ARCHIVED:
      return 'bg-[#eeeeee] text-[#555555]';
    case ContentStatus.DRAFT:
    default:
      return 'bg-[#edf3ef] text-[#4f6258]';
  }
}

function formatDate(value: Date | null) {
  return value
    ? new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
      }).format(value)
    : 'Not set';
}

export default async function AdminNewsPage({ searchParams }: AdminNewsPageProps) {
  const admin = await requireAdminUser();
  const params = (await searchParams) ?? {};
  const canCreate = hasPermission(admin, permissionKeys.contentCreate);
  const canPublish = hasPermission(admin, permissionKeys.contentPublish);
  const canArchive = hasPermission(admin, permissionKeys.contentArchive);

  const articles = await prisma.newsArticle.findMany({
    include: {
      featuredImage: true,
      updatedBy: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [{ updatedAt: 'desc' }],
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        actions={
          canCreate ? (
            <Link
              className="inline-flex items-center gap-2 rounded-md bg-[#00502e] px-4 py-2 text-sm font-semibold !text-white transition hover:bg-[#073f28]"
              href="/admin/news/new"
            >
              <Plus aria-hidden className="h-4 w-4" />
              New Item
            </Link>
          ) : null
        }
        description="Create, edit, draft, publish, unpublish, and archive news, notices, achievements, and event-style articles."
        title="News And Events"
      />

      {params.error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error}
        </div>
      ) : null}

      <AdminCard className="overflow-hidden">
        {articles.length === 0 ? (
          <div className="p-5">
            <EmptyState
              description="Create the first article, notice, achievement, or event update. It can stay as a draft until approved."
              icon={Search}
              title="No news records yet"
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left text-sm">
              <thead className="border-b border-[#d9e5de] bg-[#f8faf9] text-xs uppercase tracking-[0.08em] text-[#607268]">
                <tr>
                  <th className="px-5 py-4">Title</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Published</th>
                  <th className="px-5 py-4">Updated</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf3ef]">
                {articles.map((article) => (
                  <tr className="bg-white align-top transition hover:bg-[#fbfcfb]" key={article.id}>
                    <td className="px-5 py-4">
                      <div className="font-semibold text-[#0f3d2e]">{article.title}</div>
                      <div className="mt-1 text-xs text-[#607268]">/{article.slug}</div>
                      {article.featuredImage ? (
                        <div className="mt-2 text-xs text-[#607268]">
                          Image: {article.featuredImage.displayName ?? article.featuredImage.fileName}
                        </div>
                      ) : null}
                    </td>
                    <td className="px-5 py-4 capitalize text-[#42544b]">{article.category}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(article.status)}`}>
                        {nextStatusLabel(article.status)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#42544b]">{formatDate(article.publishedAt)}</td>
                    <td className="px-5 py-4 text-[#42544b]">
                      <div>{formatDate(article.updatedAt)}</div>
                      <div className="mt-1 text-xs text-[#607268]">{article.updatedBy?.name ?? 'System'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          className="rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                          href={`/admin/news/${article.id}/edit`}
                        >
                          Edit
                        </Link>
                        {canPublish && article.status !== ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/news/${article.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="publish" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                              type="submit"
                            >
                              <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
                              Publish
                            </button>
                          </form>
                        ) : null}
                        {canPublish && article.status === ContentStatus.PUBLISHED ? (
                          <form action={`/api/admin/news/${article.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="unpublish" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#c8d8ce] bg-white px-3 py-2 text-xs font-semibold text-[#0f3d2e] transition hover:border-[#00502e] hover:text-[#00502e]"
                              type="submit"
                            >
                              <EyeOff aria-hidden className="h-3.5 w-3.5" />
                              Unpublish
                            </button>
                          </form>
                        ) : null}
                        {canArchive && article.status !== ContentStatus.ARCHIVED ? (
                          <form action={`/api/admin/news/${article.id}/status`} method="POST">
                            <input name="intent" type="hidden" value="archive" />
                            <button
                              className="inline-flex items-center gap-1 rounded-md border border-[#ead1d1] bg-white px-3 py-2 text-xs font-semibold text-[#8a2f2f] transition hover:border-[#8a2f2f]"
                              type="submit"
                            >
                              <Archive aria-hidden className="h-3.5 w-3.5" />
                              Archive
                            </button>
                          </form>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminCard>
    </div>
  );
}
