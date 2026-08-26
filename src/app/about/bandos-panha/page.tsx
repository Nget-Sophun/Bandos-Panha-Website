import type { Metadata } from 'next';

import { getAboutBandosPanhaContent } from '@/lib/about-content';
import { AboutBandosPanha } from '@/site-pages/AboutBandosPanha';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await getAboutBandosPanhaContent();

  return {
    title: content.hero.title,
    description: content.hero.description,
    alternates: {
      canonical: '/about/bandos-panha',
    },
    openGraph: {
      title: content.hero.title,
      description: content.hero.description,
      url: '/about/bandos-panha',
      images: [
        {
          url: content.hero.image.url,
          alt: content.hero.image.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.hero.title,
      description: content.hero.description,
      images: [content.hero.image.url],
    },
  };
}

export default async function Page() {
  const content = await getAboutBandosPanhaContent();

  return <AboutBandosPanha content={content} />;
}
