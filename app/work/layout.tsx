import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getBrand } from '@/lib/brand';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand();
  return pageMetadata(brand, {
    title: `Work & Case Studies | ${brand.name}`,
    description:
      'Websites, web apps and AI tools built by London full-stack developer Milinda De Silva, including client sites, logistics platforms and independent products.',
    path: '/work',
  });
}

export default function WorkLayout({ children }: { children: ReactNode }) {
  return children;
}
