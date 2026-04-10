import type { Metadata } from 'next'
import dynamic from 'next/dynamic'

const PillIdentify = dynamic(() => import('@/components/DrugSearch'), {
  ssr: false,
  loading: () => (
    <div className="bg-white/[0.03] border-2 border-card-border rounded-lg p-8 text-center">
      <p className="text-text-muted">로드 중...</p>
    </div>
  ),
})

export const metadata: Metadata = {
  title: '알약 식별 | 약찾사 - 약 모양으로 찾기',
  description: '알약의 모양, 색상, 표시로 약을 식별하세요. 올바른 약인지 복용 전에 확인할 수 있습니다.',
  openGraph: {
    title: '알약 식별 | 약찾사',
    description: '알약의 모양과 색상으로 약을 찾으세요.',
    url: 'https://yakfinder-app.vercel.app/identify',
  }
}

export default function IdentifyPage() {
  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-white/[0.03] border-b-2 border-card-border py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🔍</span>
            <div>
              <h1 className="text-3xl font-bold text-accent">알약 식별</h1>
              <p className="text-text-muted text-sm">약의 모양과 색상으로 찾기</p>
            </div>
          </div>
          <p className="text-text-muted max-w-2xl">
            약의 모양, 색상, 표시된 글씨나 기호를 입력하면 해당 약을 찾을 수 있습니다.
            복용하기 전에 올바른 약인지 꼭 확인하세요.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <PillIdentify />
      </section>

      {/* Info Section */}
      <section className="bg-white/[0.03] border-t-2 border-card-border py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-accent mb-6">알약 식별 가이드</h2>

          <div className="space-y-6">
            <div className="tool-card">
              <h3 className="font-bold text-accent mb-3">🔍 알약 식별 방법</h3>
              <ol className="space-y-2 text-sm text-text">
                <li><strong>1. 모양 확인:</strong> 알약의 전체 모양을 확인하세요. (동그란 모양, 타원형, 캡슐 등)</li>
                <li><strong>2. 색상 확인:</strong> 알약의 색상을 정확히 파악하세요.</li>
                <li><strong>3. 표시 확인:</strong> 알약에 적힌 글씨나 기호를 확인하세요.</li>
                <li><strong>4. 정보 입력:</strong> 확인한 정보를 입력하여 약을 검색하세요.</li>
              </ol>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">✅ 주의 사항</h3>
                <ul className="space-y-2 text-sm text-text-muted">
                  <li>• 정확한 색상과 모양이 중요합니다</li>
                  <li>• 약의 표시된 글씨를 정확히 기억하세요</li>
                  <li>• 약사와 확인하는 것이 가장 좋습니다</li>
                  <li>• 유사한 모양의 약이 많을 수 있습니다</li>
                </ul>
              </div>

              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">💊 알약 종류</h3>
                <ul className="space-y-2 text-sm text-text-muted">
                  <li>• 동그란 정제 약</li>
                  <li>• 타원형 정제 약</li>
                  <li>• 캡슐형 약</li>
                  <li>• 기타 특수 모양 약</li>
                </ul>
              </div>
            </div>

            <div className="bg-accent-light bg-opacity-20 border-2 border-accent border-opacity-30 rounded-lg p-6">
              <h3 className="font-bold text-accent mb-3">📋 알약 색상 가이드</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-text mb-2">흰색 약</p>
                  <p className="text-text-muted">감기약, 소화제, 종합감기약 등 많은 약이 흰색입니다.</p>
                </div>
                <div>
                  <p className="font-semibold text-text mb-2">노란색 약</p>
                  <p className="text-text-muted">감기약, 소염제, 신경안정제 등에 많습니다.</p>
                </div>
                <div>
                  <p className="font-semibold text-text mb-2">빨간색 약</p>
                  <p className="text-text-muted">항생제, 소염제 등에서 찾아볼 수 있습니다.</p>
                </div>
                <div>
                  <p className="font-semibold text-text mb-2">파란색/녹색 약</p>
                  <p className="text-text-muted">신경안정제, 항우울제 등 일부 약에서 찾아볼 수 있습니다.</p>
                </div>
              </div>
            </div>

            <div className="tool-card bg-yellow-50 border-yellow-300">
              <h3 className="font-bold text-yellow-900 mb-3">⚠️ 중요한 안내</h3>
              <p className="text-sm text-yellow-800">
                알약 식별은 참고용입니다. 반드시 약 이름과 용량을 약사에게 확인하세요.
                잘못된 약 복용은 심각한 건강 문제를 초래할 수 있습니다.
                복용하기 전에 반드시 의사나 약사의 확인을 받으세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-accent mb-6">알약 식별의 중요성</h2>

        <div className="space-y-4">
          <div className="tool-card">
            <h3 className="font-bold text-accent mb-2">🛡️ 안전한 약물 사용</h3>
            <p className="text-text-muted">
              올바른 약을 복용하는 것은 건강을 보호하는 기본입니다.
              유사한 약물을 잘못 복용하면 부작용이 발생할 수 있습니다.
            </p>
          </div>

          <div className="tool-card">
            <h3 className="font-bold text-accent mb-2">📋 복약 기록 관리</h3>
            <p className="text-text-muted">
              복용하는 약을 정확히 파악하면 의료진에게 정확한 정보를 제공할 수 있습니다.
              이는 약물 상호작용을 예방하는 데 도움이 됩니다.
            </p>
          </div>

          <div className="tool-card">
            <h3 className="font-bold text-accent mb-2">💊 약물 상호작용 확인</h3>
            <p className="text-text-muted">
              같은 약을 여러 번 복용하는 실수를 방지할 수 있습니다.
              다른 약과의 상호작용 확인도 중요합니다.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
