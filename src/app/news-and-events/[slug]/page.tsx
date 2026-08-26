import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, ChevronRight, MapPin, Newspaper, User } from 'lucide-react';

import { LocalizedNewsText } from '@/components/news/LocalizedNewsText';
import {
  bodyJsonToText,
  getPublishedNewsArticleBySlug,
  getRelatedPublishedNewsArticles,
} from '@/lib/news';

type NewsDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function formatDate(value: Date | null) {
  return value
    ? new Intl.DateTimeFormat('en', {
        dateStyle: 'long',
      }).format(value)
    : 'Recently updated';
}

export async function generateMetadata({ params }: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedNewsArticleBySlug(slug);

  if (!article) {
    return {
      title: 'News Not Found',
    };
  }

  return {
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.summary,
    alternates: {
      canonical: `/news-and-events/${article.slug}`,
    },
    openGraph: {
      title: article.seoTitle ?? article.title,
      description: article.seoDescription ?? article.summary,
      url: `/news-and-events/${article.slug}`,
      images: article.featuredImage
        ? [
            {
              url: article.featuredImage.url,
              alt: article.featuredImage.altText ?? article.title,
            },
          ]
        : ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle ?? article.title,
      description: article.seoDescription ?? article.summary,
      images: article.featuredImage ? [article.featuredImage.url] : ['/twitter-image'],
    },
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = await getPublishedNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = await getRelatedPublishedNewsArticles(article.id);
  const body = bodyJsonToText(article.body);
  const bodyKm = bodyJsonToText(article.bodyKm);

  return (
    <main className="w-full bg-surface">
      <header className="bg-surface-container-low px-8 pb-20 pt-24">
        <div className="mx-auto max-w-7xl">
          <nav className="mb-10 flex items-center gap-2 text-sm text-on-surface-variant">
            <Link className="transition hover:text-primary" href="/">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link className="transition hover:text-primary" href="/news-and-events">
              News & Events
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="font-bold text-primary">{article.category}</span>
          </nav>

          <div className="max-w-4xl">
            <h1 className="text-4xl font-headline font-bold leading-tight text-primary md:text-6xl">
              <LocalizedNewsText en={article.title} km={article.titleKm} />
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-bold uppercase tracking-widest text-on-surface-variant">
              <span className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-secondary" />
                {formatDate(article.publishedAt)}
              </span>
              {article.department ? (
                <span className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-secondary" />
                  {article.department}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto -mt-12 max-w-7xl px-8">
        {article.featuredImage ? (
          <img
            alt={article.featuredImage.altText ?? article.title}
            className="aspect-[21/9] w-full rounded-[32px] object-cover shadow-2xl"
            referrerPolicy="no-referrer"
            src={article.featuredImage.url}
          />
        ) : (
          <div className="flex aspect-[21/9] w-full items-center justify-center rounded-[32px] bg-primary/10 text-primary shadow-sm">
            <Newspaper className="h-16 w-16" />
          </div>
        )}
      </div>

      <section className="mx-auto grid max-w-7xl gap-14 px-8 py-20 lg:grid-cols-[1fr_320px]">
        <article className="prose prose-lg max-w-none text-on-surface">
          <p className="text-xl leading-8 text-on-surface-variant">
            <LocalizedNewsText en={article.summary} km={article.summaryKm} />
          </p>
          <div className="mt-10 whitespace-pre-line text-lg leading-9 text-on-surface">
            <LocalizedNewsText en={body} km={bodyKm} />
          </div>
        </article>

        <aside className="space-y-8">
          <section className="rounded-[24px] border border-outline-variant/10 bg-surface-container-low/60 p-6">
            <h2 className="font-headline text-2xl font-bold text-primary">Article Details</h2>
            <div className="mt-6 space-y-4 text-sm text-on-surface-variant">
              <p className="flex items-center gap-3">
                <User className="h-4 w-4 text-secondary" />
                {article.authorName || 'Bandos Panha School'}
              </p>
              <p className="flex items-center gap-3 capitalize">
                <Newspaper className="h-4 w-4 text-secondary" />
                {article.category}
              </p>
            </div>
          </section>

          {relatedArticles.length > 0 ? (
            <section className="rounded-[24px] border border-outline-variant/10 bg-white p-6 shadow-sm">
              <h2 className="font-headline text-2xl font-bold text-primary">More Updates</h2>
              <div className="mt-6 space-y-5">
                {relatedArticles.map((item) => (
                  <Link className="block group" href={`/news-and-events/${item.slug}`} key={item.id}>
                    <p className="text-sm font-bold leading-6 text-primary group-hover:text-secondary">
                      <LocalizedNewsText en={item.title} km={item.titleKm} />
                    </p>
                    <p className="mt-1 text-xs text-on-surface-variant">{formatDate(item.publishedAt)}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </aside>
      </section>
    </main>
  );
}
