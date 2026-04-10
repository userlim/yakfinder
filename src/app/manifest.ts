import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '약찾사 (YakFinder)',
    short_name: '약찾사',
    description: '전국 의약품 검색 & 약국 찾기 서비스',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f0fdf4',
    theme_color: '#059669',
    categories: ['health', 'medical', 'lifestyle'],
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
    screenshots: [
      {
        src: '/screenshot-1.png',
        sizes: '540x720',
        type: 'image/png',
        form_factor: 'narrow',
      },
      {
        src: '/screenshot-2.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
      },
    ],
    shortcuts: [
      {
        name: '약 검색',
        short_name: '약 검색',
        description: '의약품을 검색합니다',
        url: '/?tab=search',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
      {
        name: '약국 찾기',
        short_name: '약국 찾기',
        description: '근처 약국을 찾습니다',
        url: '/?tab=pharmacy',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
      {
        name: '알약 식별',
        short_name: '알약 식별',
        description: '알약을 식별합니다',
        url: '/?tab=identify',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
    ],
  }
}
