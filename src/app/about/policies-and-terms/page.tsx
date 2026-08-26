import { pageMetadata } from '@/site-data/pageMetadata';
import { getPublishedPolicies, getPublishedPoliciesPageData } from '@/lib/about-content';
import { PoliciesAndTermsDetail } from '@/site-pages/PoliciesAndTermsDetail';

export const metadata = pageMetadata(
  'Policies & Terms of Condition',
  'Read school policies, academic expectations, student conduct guidance, and privacy terms for Bandos Panha International School.',
  '/about/policies-and-terms',
);

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [policies, pageData] = await Promise.all([
    getPublishedPolicies(),
    getPublishedPoliciesPageData(),
  ]);

  return <PoliciesAndTermsDetail config={pageData.config} policies={policies} />;
}
