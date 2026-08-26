import { pageMetadata } from '@/site-data/pageMetadata';
import { getPublishedGovernmentStaffPageData } from '@/lib/about-content';
import { GovernmentAndStaffDetail } from '@/site-pages/GovernmentAndStaffDetail';

export const metadata = pageMetadata(
  'Governance And Staff',
  'Meet the governance, leadership, and staff teams supporting Bandos Panha International School.',
  '/about/government-and-staff',
);

export const dynamic = 'force-dynamic';

export default async function Page() {
  const staffDisplay = await getPublishedGovernmentStaffPageData();

  return <GovernmentAndStaffDetail staffDisplay={staffDisplay} />;
}
