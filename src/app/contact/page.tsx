import { pageMetadata } from '@/site-data/pageMetadata';
import { ContactUs } from '@/site-pages/ContactUs';
import { getPublishedCampuses } from '@/lib/campuses';
import { fallbackPublicSiteSettings, getPublicSiteSettings } from '@/lib/settings';

export const metadata = pageMetadata(
  'Contact',
  'Contact Bandos Panha International School for admissions, campus tours, program questions, and general inquiries.',
  '/contact',
);

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [settings, campuses] = await Promise.all([
    getPublicSiteSettings().catch(fallbackPublicSiteSettings),
    getPublishedCampuses().catch(() => []),
  ]);

  return <ContactUs settings={settings} campuses={campuses} />;
}
