import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getPublishedManagedPrograms, getPublishedProgramBySlug } from '@/lib/programs';
import { ProgramDetail } from '@/site-pages/ProgramDetail';

const slug = 'chinese-general-education';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const program = await getPublishedProgramBySlug(slug);

  if (!program) {
    return {
      title: 'Program Not Found',
    };
  }

  return {
    title: program.name,
    description: program.summary,
    alternates: {
      canonical: `/programs/${program.slug}`,
    },
    openGraph: {
      title: program.name,
      description: program.summary,
      url: `/programs/${program.slug}`,
      images: program.image
        ? [
            {
              url: program.image,
              alt: program.imageAlt,
            },
          ]
        : ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: program.name,
      description: program.summary,
      images: program.image ? [program.image] : ['/twitter-image'],
    },
  };
}

export default async function Page() {
  const [program, programs] = await Promise.all([
    getPublishedProgramBySlug(slug),
    getPublishedManagedPrograms(),
  ]);

  if (!program) {
    notFound();
  }

  const relatedPrograms = programs.filter((item) => item.id !== program.id);

  return <ProgramDetail program={program} relatedPrograms={relatedPrograms} />;
}
