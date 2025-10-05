import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

export const metadata: Metadata = {
  title: "AI Resume Feedback & Review Tool | Get Professional Resume Critique - MultiAgent Resume",
  description:
    "Get expert AI-powered resume feedback in minutes from 7 specialized agents. Comprehensive resume analysis for ATS compatibility, formatting, content quality, and industry optimization. Join the waitlist and get 50% off launch pricing!",
  keywords: "resume feedback, resume review, AI resume critique, professional resume analysis, ATS resume checker, resume improvement, CV feedback, career document review, resume optimization, multi-agent AI",
  authors: [{ name: "MultiAgent Resume" }],
  creator: "MultiAgent Resume",
  publisher: "MultiAgent Resume",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://multiagentresume.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Get Professional AI Resume Feedback & Review | MultiAgent Resume",
    description: "Advanced AI resume feedback from 7 specialized agents. Get instant professional resume critique, ATS optimization, and industry-specific recommendations. Waitlist members save 50% for one year!",
    url: '/',
    siteName: 'MultiAgent Resume',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MultiAgent Resume - AI-Powered Resume Feedback Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Get Professional AI Resume Feedback & Review | MultiAgent Resume",
    description: "7 AI agents provide comprehensive resume feedback, ATS optimization, and career document critique in minutes. Join waitlist for 50% off first year!",
    images: ['/og-image.png'],
    creator: '@multiagentresume',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://multiagentresume.org/#organization",
        "name": "MultiAgent Resume",
        "url": "https://multiagentresume.org",
        "logo": {
          "@type": "ImageObject",
          "url": "https://multiagentresume.org/logo.png"
        },
        "description": "AI-powered resume feedback and review platform using multi-agent technology with 7 specialized AI agents",
        "sameAs": [
          "https://twitter.com/multiagentresume",
          "https://linkedin.com/company/multiagentresume"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://multiagentresume.org/#website",
        "url": "https://multiagentresume.org",
        "name": "MultiAgent Resume",
        "description": "Professional AI Resume Feedback & Review Tool with Multi-Agent Technology",
        "publisher": {
          "@id": "https://multiagentresume.org/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://multiagentresume.org/?s={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://multiagentresume.org/#webpage",
        "url": "https://multiagentresume.org",
        "name": "AI Resume Feedback & Review Tool | Get Professional Resume Critique",
        "isPartOf": {
          "@id": "https://multiagentresume.org/#website"
        },
        "about": {
          "@id": "https://multiagentresume.org/#organization"
        },
        "description": "Get expert AI-powered resume feedback in minutes. 7 specialized agents analyze your resume for ATS compatibility, formatting, content quality, and industry optimization."
      },
      {
        "@type": "SoftwareApplication",
        "name": "MultiAgent Resume",
        "applicationCategory": "BusinessApplication",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "description": "Waitlist members receive 50% off launch pricing for the first year"
        },
        "operatingSystem": "Web",
        "description": "AI-powered resume feedback platform with 7 specialized agents for comprehensive career document review and optimization"
      }
    ]
  }

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
