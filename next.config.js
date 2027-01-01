/** @type {import('next').NextConfig} */

// Only these sites may be fetched through the image optimiser. Add a hostname
// here when portfolioData.ts uses an image from somewhere new.
const imageHosts = [
  'admin.ositcom.com',
  'ardentdc.com',
  'ascentialcdn.filespin.io',
  'assets-prd.ignimgs.com',
  'bevinfogroup.com',
  'ember-bank.cdn.prismic.io',
  'i0.wp.com',
  'images.prismic.io',
  'images.twinkl.co.uk',
  'media.www.kent.ac.uk',
  'mms-delivery.sitecorecloud.io',
  'mymodernmet.com',
  'neshealthcare.co.uk',
  'taigacloud.com',
  'www.basewellness.co.uk',
  'www.buyandship.com.my',
  'www.coltdatacentres.net',
  'www.nicksofcalvert.com',
  'www.simplybusiness.co.uk',
  'www.teachers-uk.co.uk',
  'www.teamlewis.com',
  'www.thewebkitchen.co.uk',
];

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig = {
  poweredByHeader: false,
  // Put titles and descriptions in the page head for every crawler, including AI ones.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: imageHosts.map((hostname) => ({ protocol: 'https', hostname, pathname: '/**' })),
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 90],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

module.exports = nextConfig;
