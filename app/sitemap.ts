import type { MetadataRoute } from 'next';
import { MAIN_SITE_URL } from '@/lib/brand';
import { portfolioDataDesc } from '@/lib/portfolioData';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/work', '/hire-me', '/about', '/contact'];
  const projects = portfolioDataDesc.map((p) => `/work/${p.slug}`);
  return [...pages, ...projects].map((path) => ({ url: `${MAIN_SITE_URL}${path}` }));
}
