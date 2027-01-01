// Single source for estimator prices, also used in structured data, the FAQ and llms.txt.
export interface ServiceOpt { value: string; price: number; }
export interface MultOpt { value: string; mult: number; subtitle: string; }

export const SERVICES: ServiceOpt[] = [
  { value: 'Marketing / landing site', price: 170 },
  { value: 'Web app / full-stack', price: 1140 },
  { value: 'AI tool / integration', price: 150 },
  { value: 'Knowledge base / docs', price: 80 },
  { value: 'CMS / digital presence', price: 100 },
  { value: 'SEO, AIO & GEO', price: 60 },
];

export const SIZES: MultOpt[] = [
  { value: 'Small', mult: 0.7, subtitle: '1-3 pages / one feature' },
  { value: 'Medium', mult: 1, subtitle: 'Multi-page / several features' },
  { value: 'Large', mult: 1.8, subtitle: 'Full product / platform' },
];

export const TIMELINES: MultOpt[] = [
  { value: 'Standard', mult: 1, subtitle: 'Normal scheduling' },
  { value: 'Priority', mult: 1.35, subtitle: 'Rushed · +35%' },
];

export const ADDONS: ServiceOpt[] = [
  { value: 'Copywriting', price: 100 },
  { value: 'Analytics & tracking', price: 80 },
  { value: 'Accessibility audit', price: 60 },
  { value: '3 months support', price: 90 },
];

const SMALL_MULT = SIZES.find((s) => s.value === 'Small')?.mult ?? 1;

export function gbp(n: number) {
  return `£${Math.round(n).toLocaleString('en-GB')}`;
}

/** Lowest price shown for a service, which is for a small project. */
export function fromPrice(service: ServiceOpt): number {
  return Math.round(service.price * SMALL_MULT);
}
