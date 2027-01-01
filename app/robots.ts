import type { MetadataRoute } from 'next';
import { MAIN_SITE_URL } from '@/lib/brand';

// One open rule covers search engines and AI assistants alike.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${MAIN_SITE_URL}/sitemap.xml`,
  };
}
