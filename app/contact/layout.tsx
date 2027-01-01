import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getBrand } from '@/lib/brand';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand();
  return pageMetadata(brand, {
    title: `Contact | ${brand.name}`,
    description:
      'Tell Milinda De Silva about your website, web app or AI project. Every message is read personally, with a reply within one business day.',
    path: '/contact',
  });
}

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
