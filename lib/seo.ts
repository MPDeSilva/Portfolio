import type { Metadata } from 'next';
import { Brand, MAIN_SITE_URL } from '@/lib/brand';
import { SERVICES, fromPrice } from '@/lib/pricing';
import type { PortfolioProject } from '@/lib/portfolioData';

interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
}

/** Title, description, canonical and sharing tags for one page. */
export function pageMetadata(brand: Brand, { title, description, path, image }: PageSeo): Metadata {
  const images = [image ?? brand.ogImage];
  return {
    title,
    description,
    alternates: { canonical: `${MAIN_SITE_URL}${path === '/' ? '' : path}` },
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      siteName: brand.name,
      url: `${brand.url}${path === '/' ? '' : path}`,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

const PERSON_ID = `${MAIN_SITE_URL}/#milinda`;
const STUDIO_ID = `${MAIN_SITE_URL}/#studio`;

export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': STUDIO_ID,
      name: 'MDS Studio',
      url: MAIN_SITE_URL,
      logo: `${MAIN_SITE_URL}/icon-512.png`,
      description:
        'London-based web development studio run by full-stack developer Milinda De Silva, building websites, web apps and AI tools.',
      founder: { '@id': PERSON_ID },
      address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: `${MAIN_SITE_URL}/contact` },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Milinda De Silva',
      alternateName: 'Milinda Prasan De Silva',
      url: `${MAIN_SITE_URL}/about`,
      image: `${MAIN_SITE_URL}/images/profile/milinda.jpg`,
      jobTitle: 'Full-Stack Developer',
      worksFor: [{ '@id': STUDIO_ID }, { '@type': 'Organization', name: 'Air Business Limited' }],
      homeLocation: { '@type': 'City', name: 'London' },
      knowsAbout: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Web accessibility', 'SEO', 'AI integration', 'Headless CMS'],
      sameAs: [
        'https://www.linkedin.com/in/milinda-de-silva/',
        'https://github.com/MPDeSilva',
        'https://www.milindadesilva.com',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${MAIN_SITE_URL}/#website`,
      name: 'MDS Studio',
      url: MAIN_SITE_URL,
      inLanguage: 'en-GB',
      publisher: { '@id': STUDIO_ID },
    },
  ],
};

export const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': SERVICES.map((service) => ({
    '@type': 'Service',
    name: service.value,
    provider: { '@id': STUDIO_ID },
    url: `${MAIN_SITE_URL}/hire-me`,
    offers: {
      '@type': 'Offer',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: fromPrice(service), priceCurrency: 'GBP', valueAddedTaxIncluded: false },
    },
  })),
};

export function projectJsonLd(project: PortfolioProject) {
  const url = `${MAIN_SITE_URL}/work/${project.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        name: project.title,
        description: project.description,
        url,
        image: new URL(project.image, MAIN_SITE_URL).href,
        keywords: project.technologies.join(', '),
        contributor: { '@id': PERSON_ID },
        ...(project.liveLink && { sameAs: project.liveLink }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: MAIN_SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${MAIN_SITE_URL}/work` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}
