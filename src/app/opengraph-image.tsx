import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = '약찾사 - 전국 의약품 검색 & 약국 찾기'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(135deg, #0a0a0f 0%, #05966930 50%, #0a0a0f 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"Nunito", sans-serif',
          gap: '20px',
        }}
      >
        {/* Emoji Pill */}
        <div style={{ fontSize: '120px' }}>💊</div>

        {/* Main Title */}
        <div
          style={{
            fontSize: '80px',
            fontWeight: 'bold',
            color: '#059669',
            textAlign: 'center',
            lineHeight: '1.2',
          }}
        >
          약찾사
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: '48px',
            color: '#6b8f6b',
            textAlign: 'center',
            maxWidth: '900px',
            lineHeight: '1.3',
          }}
        >
          전국 의약품 검색 & 약국 찾기
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: '32px',
            color: '#1a2e1a',
            textAlign: 'center',
            marginTop: '20px',
          }}
        >
          yakfinder-app.vercel.app
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
