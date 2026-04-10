import type { Metadata } from 'next'
import { Script } from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  title: '약찾사 - 전국 의약품 검색 & 약국 찾기 (무료, 2026)',
  description: '전국 67,000개 약국 검색과 의약품 정보를 한눈에. 약 이름, 효능, 부작용을 무료로 검색하세요. 식약처 공공데이터 기반.',
  keywords: '약 검색, 약국 찾기, 의약품 검색, 약 이름 검색, 약 효능, 약 부작용, 알약 식별, 약국 위치, 전국 약국, 의약품 정보, 타이레놀, 약국 영업시간, 처방전 약, 일반의약품, 약찾사',
  metadataBase: new URL('https://yakfinder-app.vercel.app'),
  openGraph: {
    title: '약찾사 - 전국 의약품 검색 & 약국 찾기',
    description: '전국 67,000개 약국 검색과 의약품 정보를 한눈에',
    url: 'https://yakfinder-app.vercel.app',
    siteName: '약찾사',
    images: [
      {
        url: 'https://yakfinder-app.vercel.app/og-image.png',
        width: 1200,
        height: 630,
      }
    ],
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '약찾사 - 전국 의약품 검색 & 약국 찾기',
    description: '전국 67,000개 약국 검색과 의약품 정보를 한눈에',
    images: ['https://yakfinder-app.vercel.app/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  icons: {
    icon: '/favicon.svg',
  },
  alternates: {
    canonical: 'https://yakfinder-app.vercel.app',
    languages: {
      'ko': 'https://yakfinder-app.vercel.app',
      'en': 'https://yakfinder-app.vercel.app/en',
      'x-default': 'https://yakfinder-app.vercel.app',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#059669" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

        {/* Google Site Verification */}
        <meta name="google-site-verification" content="hsjncRi9cl3tz3Otd6SJKurSt_V1bZ0AKO-bdWIGeHM" />
        <meta name="google-site-verification" content="ETO59LUETFhBHTx7GMun0GscvJgzLq2iGWdeAmh3e10" />

        {/* Google AdSense */}
        <meta name="google-adsense-account" content="ca-pub-4361110443201092" />
        <Script
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4361110443201092"
          crossOrigin="anonymous"
        />

        {/* Google Analytics 4 */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-P04TH8XJJ9"
        />
        <Script
          id="ga-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-P04TH8XJJ9', {
                anonymize_ip: true
              });
            `,
          }}
        />

        {/* Preconnect and DNS Prefetch */}
        <link rel="preconnect" href="https://googletagmanager.com" />
        <link rel="dns-prefetch" href="https://googletagmanager.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />

        {/* BreadcrumbList Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://yakfinder-app.vercel.app"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "약 검색",
                  "item": "https://yakfinder-app.vercel.app"
                }
              ]
            })
          }}
        />

        {/* Organization + WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "약찾사",
              "alternateName": "YakFinder",
              "url": "https://yakfinder-app.vercel.app",
              "logo": "https://yakfinder-app.vercel.app/favicon.svg",
              "description": "전국 의약품 검색 & 약국 찾기 서비스",
              "sameAs": [
                "https://yakfinder-app.vercel.app"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Customer Service",
                "url": "https://yakfinder-app.vercel.app"
              }
            })
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "약찾사",
              "url": "https://yakfinder-app.vercel.app",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://yakfinder-app.vercel.app?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              },
              "publisher": {
                "@type": "Organization",
                "name": "UtiliCalc Tools"
              }
            })
          }}
        />

        {/* Speakable Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", ".keyword-seo-section p"]
              }
            })
          }}
        />
      </head>
      <body>
        {children}

        <footer className="bg-white border-t-2 border-card-border mt-12 py-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8">
              <h3 className="text-accent font-bold mb-4">약찾사와 함께하는 도구들</h3>
              <p className="text-text-muted mb-4">건강하고 똑똑한 생활을 위한 필수 도구들</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a href="https://bmi-calculator-free.vercel.app" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light">
                  → BMI 계산기 (무료)
                </a>
                <a href="https://loan-payment-calculator-eosin.vercel.app" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light">
                  → 대출 상환 계산기
                </a>
                <a href="https://currency-exchange-calculator-wheat.vercel.app" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light">
                  → 환율 계산기
                </a>
                <a href="https://take-home-pay-calculator-sandy.vercel.app" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light">
                  → 실수령액 계산기
                </a>
                <a href="https://utilicalc.vercel.app" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light">
                  → UtiliCalc 도구 모음
                </a>
              </div>
            </div>

            <div className="border-t border-card-border pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
                <span className="text-text-muted text-sm">© 2026 약찾사 (YakFinder)</span>
                <div className="flex gap-6">
                  <a href="/privacy-policy" className="text-text-muted hover:text-accent text-sm">
                    개인정보 처리방침
                  </a>
                  <a href="/terms" className="text-text-muted hover:text-accent text-sm">
                    이용약관
                  </a>
                </div>
              </div>
              <p className="text-text-muted text-xs text-center">
                약찾사는 식약처 공공데이터를 기반으로 제공되는 정보 검색 서비스입니다. 의료 상담은 전문 의료진과 상담하세요.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
