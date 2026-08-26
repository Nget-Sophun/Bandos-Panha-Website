import { pageMetadata } from '@/site-data/pageMetadata';
import { AllCampuses } from '@/site-pages/AllCampuses';
import { getPublishedCampuses } from '@/lib/campuses';

export const metadata = pageMetadata(
  'Campuses',
  'Explore Bandos Panha International School campuses, locations, facilities, and campus tour options.',
  '/campuses',
);

export const dynamic = 'force-dynamic';

export default async function Page() {
  const campuses = await getPublishedCampuses();

  return <AllCampuses campuses={campuses} />;
}
