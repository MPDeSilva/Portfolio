import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getBrand } from '@/lib/brand';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand();
  return pageMetadata(brand, {
    title: `About Milinda De Silva, Full-Stack Developer | ${brand.name}`,
    description:
      'Milinda De Silva is a full-stack developer in London working with Next.js, React, TypeScript and NestJS. See skills, experience and career history.',
    path: '/about',
  });
}

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
