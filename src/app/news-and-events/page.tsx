import Link from 'next/link';
import { CalendarDays, ChevronRight, Newspaper } from 'lucide-react';

import { LocalizedNewsText } from '@/components/news/LocalizedNewsText';
import { pageMetadata } from '@/site-data/pageMetadata';
import { getPublishedNewsArticles } from '@/lib/news';

export const metadata = pageMetadata(
  'News And Events',
  'Read published Bandos Panha International School news, events, notices, campus moments, and community updates.',
  '/news-and-events',
);

export const dynamic = 'force-dynamic';

function formatDate(value: Date | null) {
  return value
    ? new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
      }).format(value)
    : 'Recently updated';
}

export default async function NewsAndEventsPage() {
  const articles = await getPublishedNewsArticles();
  const featuredArticle = articles.find((article) => article.isFeatured) ?? articles[0];
  const secondaryArticles = articles.filter((article) => article.id !== featuredArticle?.id);

  return (
    <main className="w-full bg-surface">
      <header className="relative flex min-h-[600px] items-center justify-center overflow-hidden px-8 py-28 text-center text-white">
        <div className="absolute inset-0 z-0 bg-primary">
          {featuredArticle?.featuredImage ? (
            <img
              alt={featuredArticle.featuredImage.altText ?? featuredArticle.title}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
              src={featuredArticle.featuredImage.url}
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="mb-8 font-headline text-5xl font-bold leading-tight md:text-7xl">News & Events</h1>
          <p className="mx-auto max-w-3xl text-xl font-light leading-relaxed text-white/90">
            Published stories, notices, achievements, and event updates from the Bandos Panha community.
          </p>
        </div>
      </header>

      <section className="px-8 py-20">
        <div className="mx-auto max-w-7xl">
          {articles.length === 0 ? (
            <div className="rounded-[24px] border border-outline-variant/20 bg-white px-8 py-16 text-center shadow-sm">
              <Newspaper className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-6 text-3xl font-headline font-bold text-primary">No published news yet</h2>
              <p className="mx-auto mt-3 max-w-xl text-on-surface-variant">
                Draft and archived records are hidden from the public website. Published items will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-16">
              {featuredArticle ? (
                <article className="grid overflow-hidden rounded-[28px] bg-surface-container-low shadow-xl lg:grid-cols-[1.2fr_0.8fr]">
                  {featuredArticle.featuredImage ? (
                    <img
                      alt={featuredArticle.featuredImage.altText ?? featuredArticle.title}
                      className="h-full min-h-80 w-full object-cover"
                      referrerPolicy="no-referrer"
                      src={featuredArticle.featuredImage.url}
                    />
                  ) : (
                    <div className="flex min-h-80 items-center justify-center bg-primary/10 text-primary">
                      <Newspaper className="h-16 w-16" />
                    </div>
                  )}
                  <div className="flex flex-col justify-center p-8 lg:p-12">
                    <span className="w-fit rounded-full bg-secondary-container px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-on-secondary-container">
                      {featuredArticle.category}
                    </span>
                    <h2 className="mt-6 text-3xl font-headline font-bold leading-tight text-primary md:text-4xl">
                      <LocalizedNewsText en={featuredArticle.title} km={featuredArticle.titleKm} />
                    </h2>
                    <p className="mt-5 text-base leading-7 text-on-surface-variant">
                      <LocalizedNewsText en={featuredArticle.summary} km={featuredArticle.summaryKm} />
                    </p>
                    <div className="mt-8 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-on-surface-variant">
                      <CalendarDays className="h-5 w-5 text-secondary" />
                      {formatDate(featuredArticle.publishedAt)}
                    </div>
                    <Link
                      className="mt-8 inline-flex items-center text-lg font-bold text-primary transition hover:gap-3"
                      href={`/news-and-events/${featuredArticle.slug}`}
                    >
                      Read story
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  </div>
                </article>
              ) : null}

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {secondaryArticles.map((article) => (
                  <Link
                    className="group overflow-hidden rounded-[24px] border border-outline-variant/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    href={`/news-and-events/${article.slug}`}
                    key={article.id}
                  >
                    {article.featuredImage ? (
                      <img
                        alt={article.featuredImage.altText ?? article.title}
                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        src={article.featuredImage.url}
                      />
                    ) : (
                      <div className="flex h-56 items-center justify-center bg-primary/10 text-primary">
                        <Newspaper className="h-10 w-10" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                          {article.category}
                        </span>
                        <time className="text-xs font-semibold text-on-surface-variant">
                          {formatDate(article.publishedAt)}
                        </time>
                      </div>
                      <h3 className="mt-4 text-xl font-headline font-bold leading-tight text-primary">
                        <LocalizedNewsText en={article.title} km={article.titleKm} />
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-on-surface-variant">
                        <LocalizedNewsText en={article.summary} km={article.summaryKm} />
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
