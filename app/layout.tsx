import './globals.css'
import 'plyr/dist/plyr.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getBrand, MAIN_SITE_URL } from '@/lib/brand'
import { Metadata } from 'next'
import { ReactNode } from 'react'

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrand();
  return {
    metadataBase: new URL(MAIN_SITE_URL),
    // './' means the current page, so each page points to itself on the main site.
    alternates: { canonical: './' },
    title: brand.title,
    description: brand.description,
    keywords: 'web development, portfolio, software, coding, programming, London, Next.js, React, TypeScript',
    icons: {
      icon: [
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-96.png', sizes: '96x96', type: 'image/png' },
      ],
    },
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      url: brand.url,
      siteName: brand.name,
      title: brand.title,
      description: brand.description,
    },
  }
}

interface RootLayoutProps {
  children: ReactNode
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const brand = await getBrand()

  return (
    <html lang="en">
      <head>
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
