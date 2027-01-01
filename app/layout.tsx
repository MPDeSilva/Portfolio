import './globals.css'
import 'plyr/dist/plyr.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { getBrand, MAIN_SITE_URL } from '@/lib/brand'
import { pageMetadata, siteJsonLd } from '@/lib/seo'
import { Metadata } from 'next'
import { ReactNode } from 'react'

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand();
  return {
    metadataBase: new URL(MAIN_SITE_URL),
    ...pageMetadata(brand, { title: brand.title, description: brand.description, path: '/' }),
    keywords: 'web development, portfolio, software, coding, programming, London, Next.js, React, TypeScript',
    icons: {
      icon: [
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-96.png', sizes: '96x96', type: 'image/png' },
      ],
    },
  }
}

interface RootLayoutProps {
  children: ReactNode
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const brand = await getBrand()

  return (
    <html lang="en-GB">
      <head>
        <JsonLd data={siteJsonLd} />
        {/* Show animated sections to visitors and crawlers without JavaScript. */}
        <noscript><style>{`.reveal, main [style*="opacity:0"] { opacity: 1 !important; transform: none !important; }`}</style></noscript>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" href="https://db.onlinewebfonts.com/t/2aea0ac500c896188f9ad191c231029c.woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/iez0mnq.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-ink-900" suppressHydrationWarning={true}>
        <Navbar name={brand.name} tagline={brand.tagline} />
        <main className="grow">
          {children}
        </main>
        <Footer name={brand.legalName} />
      </body>
    </html>
  )
}
