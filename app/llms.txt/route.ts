import { MAIN_SITE_URL } from '@/lib/brand';
import { portfolioDataDesc } from '@/lib/portfolioData';
import { ADDONS, SERVICES, fromPrice, gbp } from '@/lib/pricing';

export const dynamic = 'force-static';

// Plain-text summary for AI assistants (llmstxt.org), built from the same data as the site.
export function GET() {
  const body = `# MDS Studio

> MDS Studio is the London-based web development studio of Milinda De Silva, a full-stack developer. It builds websites, web apps and AI tools, and clients work directly with Milinda from first call to launch.

- Location: London, UK. Works remotely with clients anywhere.
- Main technologies: Next.js, React, TypeScript, NestJS, Node.js, Tailwind CSS
- Typical timelines: 2-3 weeks for a landing site, a couple of months for a full application
- Fixed quote agreed before work starts

## Pages

- [Services and price estimator](${MAIN_SITE_URL}/hire-me): what is offered, starting prices, process and common questions
- [Work](${MAIN_SITE_URL}/work): all projects
- [About](${MAIN_SITE_URL}/about): skills and career history
- [Contact](${MAIN_SITE_URL}/contact): enquiry form

## Starting prices

Estimates for a small project in GBP, excluding VAT. Final quotes depend on scope.

${SERVICES.map((s) => `- ${s.value}: from ${gbp(fromPrice(s))}`).join('\n')}

Optional add-ons: ${ADDONS.map((a) => `${a.value} ${gbp(a.price)}`).join(', ')}

## Projects

${portfolioDataDesc.map((p) => `- [${p.title}](${MAIN_SITE_URL}/work/${p.slug}): ${p.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
