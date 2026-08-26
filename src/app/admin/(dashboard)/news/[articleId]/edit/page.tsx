import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { NewsArticleForm } from '../../NewsArticleForm';

export const metadata: Metadata = {
  title: 'Edit News Item',
};

type EditNewsPageProps = {
  params: Promise<{
    articleId: string;
  }>;
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function EditNewsPage({ params, searchParams }: EditNewsPageProps) {
  const { articleId } = await params;
  const query = (await searchParams) ?? {};
  const [article, media] = await Promise.all([
    prisma.newsArticle.findUnique({
      where: { id: articleId },
    }),
    prisma.media.findMany({
      orderBy: [{ updatedAt: 'desc' }],
      take: 100,
    }),
  ]);

  if (!article) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Update content, metadata, featured image, draft state, and publishing status for this news record."
        title="Edit News Item"
      />
      <NewsArticleForm
        action={`/api/admin/news/${article.id}`}
        article={article}
        error={query.error}
        media={media}
      />
    </div>
  );
}
