import { pageMetadata } from '@/site-data/pageMetadata';
import { getPublishedAwardCertificationPageData } from '@/lib/about-content';
import { AwardAndCertificationDetail } from '@/site-pages/AwardAndCertificationDetail';

export const metadata = pageMetadata(
  'Awards And Certifications',
  'Review Bandos Panha International School awards, recognitions, and certification highlights.',
  '/about/award-and-certification',
);

export const dynamic = 'force-dynamic';

export default async function Page() {
  const pageData = await getPublishedAwardCertificationPageData();

  return <AwardAndCertificationDetail pageData={pageData} />;
}
