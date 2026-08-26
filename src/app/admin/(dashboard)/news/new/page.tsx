import type { Metadata } from 'next';

import { AdminPageHeader } from '@/components/admin/AdminPageHeader';
import { prisma } from '@/lib/db';
import { NewsArticleForm } from '../NewsArticleForm';

export const metadata: Metadata = {
  title: 'Create News Item',
};

type NewNewsPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function NewNewsPage({ searchParams }: NewNewsPageProps) {
  const params = (await searchParams) ?? {};
  const media = await prisma.media.findMany({
    orderBy: [{ updatedAt: 'desc' }],
    take: 100,
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        description="Create a news article, notice, achievement, or event-style update. Save as draft until it is ready for public publishing."
        title="Create News Item"
      />
      <NewsArticleForm action="/api/admin/news" error={params.error} media={media} />
    </div>
  );
}
