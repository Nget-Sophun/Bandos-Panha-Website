import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
  getPublishedCampusBySlug,
  getRelatedPublishedCampuses,
} from '@/lib/campuses';
import { CampusDetail } from '@/site-pages/CampusDetail';

type PageProps = {
  params: Promise<{
    campusSlug: string;
  }>;
};

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { campusSlug } = await params;
  const campus = await getPublishedCampusBySlug(campusSlug);

  if (!campus) {
    return {
      title: 'Campus Not Found',
    };
  }

  return {
    title: campus.name,
    description: campus.description,
    alternates: {
      canonical: `/campuses/${campus.slug}`,
    },
    openGraph: {
      title: campus.name,
      description: campus.description,
      url: `/campuses/${campus.slug}`,
      images: [
        {
          url: campus.image,
          alt: campus.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: campus.name,
      description: campus.description,
      images: [campus.image],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { campusSlug } = await params;
  const campus = await getPublishedCampusBySlug(campusSlug);

  if (!campus) {
    notFound();
  }

  const relatedCampuses = await getRelatedPublishedCampuses(campus.id);

  return <CampusDetail campus={campus} relatedCampuses={relatedCampuses} />;
}
