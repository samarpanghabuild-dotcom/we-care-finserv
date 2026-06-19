import { MetadataRoute } from 'next';
import { SITE } from '@/lib/siteConfig';

export default function robots(): MetadataRoute.Robots {
  const base = SITE.url.replace(/\/$/, '');
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/admin'] },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
