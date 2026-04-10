import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-bg flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="text-6xl mb-4">💊</div>
        <h1 className="text-4xl font-bold text-accent mb-4">페이지를 찾을 수 없습니다</h1>
        <p className="text-text-muted text-lg mb-8">
          요청하신 페이지가 존재하지 않습니다. 약찾사 홈페이지로 이동하여 의약품을 검색해보세요.
        </p>

        <div className="space-y-4">
          <Link href="/" className="tool-button block">
            홈페이지로 돌아가기
          </Link>

          <div className="bg-white/[0.03]/[0.03] border-2 border-card-border rounded-lg p-6 text-left">
            <h2 className="font-bold text-accent mb-3">빠른 링크</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-accent hover:text-accent-light">
                  → 약 검색
                </Link>
              </li>
              <li>
                <Link href="/" className="text-accent hover:text-accent-light">
                  → 약국 찾기
                </Link>
              </li>
              <li>
                <Link href="/" className="text-accent hover:text-accent-light">
                  → 알약 식별
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-accent hover:text-accent-light">
                  → 개인정보 처리방침
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-accent hover:text-accent-light">
                  → 이용약관
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
