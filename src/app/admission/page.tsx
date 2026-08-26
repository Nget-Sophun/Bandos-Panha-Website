import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getPublishedAdmissionPage } from '@/lib/admission';
import { AdmissionDetail } from '@/site-pages/AdmissionDetail';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const admission = await getPublishedAdmissionPage();

  if (!admission) {
    return {
      title: 'Admission Not Found',
    };
  }

  return {
    title: admission.title,
    description: admission.intro,
    alternates: {
      canonical: '/admission',
    },
    openGraph: {
      title: admission.title,
      description: admission.intro,
      url: '/admission',
      images: admission.image
        ? [
            {
              url: admission.image,
              alt: admission.imageAlt,
            },
          ]
        : ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: admission.title,
      description: admission.intro,
      images: admission.image ? [admission.image] : ['/twitter-image'],
    },
  };
}

export default async function Page() {
  const admission = await getPublishedAdmissionPage();

  if (!admission) {
    notFound();
  }

  return <AdmissionDetail admission={admission} />;
}
