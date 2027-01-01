import { headers } from 'next/headers';

export interface Brand {
  name: string;
  legalName: string;
  tagline: string;
  url: string;
  title: string;
  description: string;
  hireTitle: string;
  hireDescription: string;
  ogImage: string;
}

const STUDIO: Brand = {
  name: 'MDS Studio',
  legalName: 'MDS Studio',
  tagline: 'Software & Web Development · London',
  url: 'https://www.mdsstudio.london',
  title: 'MDS Studio - Software & Web Development · London',
  description:
    'MDS Studio is the London-based studio of full-stack developer Milinda De Silva. Fast, beautiful, dependable web products.',
  hireTitle: 'Work with MDS Studio - Services & Estimate',
  hireDescription:
    'Hire MDS Studio for full-stack web development, AI tools, SEO and more. Get an instant ballpark estimate.',
  ogImage: '/images/og/mds-studio.png',
};

const PERSONAL: Brand = {
  name: 'Milinda De Silva',
  legalName: 'Milinda Prasan De Silva',
  tagline: 'Software & Web Developer · London',
  url: 'https://www.milindadesilva.com',
  title: 'Milinda De Silva - Software & Web Developer · London',
  description:
    'Portfolio of Milinda De Silva - full-stack & web developer based in London. Fast, beautiful, dependable web products.',
  hireTitle: 'Work with Milinda - Services & Estimate',
  hireDescription:
    'Hire Milinda De Silva for full-stack web development, AI tools, SEO and more. Get an instant ballpark estimate.',
  ogImage: '/images/og/milinda-de-silva.png',
};

// Both domains serve the same pages, so search engines are told this is the main one.
export const MAIN_SITE_URL = STUDIO.url;

// One site, two domains. milindadesilva.com shows the personal brand; every other
// address shows MDS Studio. To preview the personal brand locally, open
// http://milindadesilva.localhost:3000
export async function getBrand(): Promise<Brand> {
  const host = (await headers()).get('host') ?? '';
  return /^(www\.)?milindadesilva\./i.test(host) ? PERSONAL : STUDIO;
}
