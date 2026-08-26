import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getActivePublishedTuition } from '@/lib/tuition';
import { TuitionDetail } from '@/site-pages/TuitionDetail';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const tuition = await getActivePublishedTuition();

  if (!tuition) {
    return {
      title: 'Tuition Not Found',
    };
  }

  return {
    title: tuition.title,
    description: tuition.intro,
    alternates: {
      canonical: '/tuition-fee',
    },
    openGraph: {
      title: tuition.title,
      description: tuition.intro,
      url: '/tuition-fee',
      images: tuition.image
        ? [
            {
              url: tuition.image,
              alt: tuition.imageAlt,
            },
          ]
        : ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: tuition.title,
      description: tuition.intro,
      images: tuition.image ? [tuition.image] : ['/twitter-image'],
    },
  };
}

export default async function Page() {
  const tuition = await getActivePublishedTuition();

  if (!tuition) {
    notFound();
  }

  return <TuitionDetail tuition={tuition} />;
}
