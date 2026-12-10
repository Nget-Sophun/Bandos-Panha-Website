import type { MetadataRoute } from 'next';

function siteUrl() {
  const configuredUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  )
    .trim()
    .replace(/\/+$/, '');

  return configuredUrl.startsWith('http') ? configuredUrl : `https://${configuredUrl}`;
}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
