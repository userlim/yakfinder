import type { Metadata } from 'next'
import dynamic from 'next/dynamic'

const PharmacySearch = dynamic(() => import('@/components/DrugSearch'), {
  ssr: false,
  loading: () => (
    <div className="bg-white/[0.03] border-2 border-card-border rounded-lg p-8 text-center">
      <p className="text-text-muted">로드 중...</p>
    </div>
  ),
})

export const metadata: Metadata = {
  title: '약국 찾기 | 약찾사 - 전국 약국 검색',
  description: '전국 약국을 쉽게 찾으세요. 약국 위치, 전화번호, 영업시간을 한눈에 확인할 수 있습니다.',
  openGraph: {
    title: '약국 찾기 | 약찾사',
    description: '전국 약국 위치와 영업시간을 검색하세요.',
    url: 'https://yakfinder-app.vercel.app/pharmacy',
  }
}

export default function PharmacyPage() {
  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-white/[0.03] border-b-2 border-card-border py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🏥</span>
            <div>
              <h1 className="text-3xl font-bold text-accent">약국 찾기</h1>
              <p className="text-text-muted text-sm">전국 약국 위치 및 정보 검색</p>
            </div>
          </div>
          <p className="text-text-muted max-w-2xl">
            지역명을 입력하면 해당 지역의 약국 정보를 검색할 수 있습니다.
            약국의 주소, 전화번호, 영업시간을 한눈에 확인하세요.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <PharmacySearch />
      </section>

      {/* Info Section */}
      <section className="bg-white/[0.03] border-t-2 border-card-border py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-accent mb-6">약국 찾기 정보</h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="tool-card">
              <h3 className="font-bold text-accent mb-2">🏪 약국 운영 정보</h3>
              <p className="text-sm text-text-muted">
                전국 모든 약국의 정확한 영업시간과 연락처를 확인할 수 있습니다.
                야간, 일요일 영업 약국 정보도 제공됩니다.
              </p>
            </div>

            <div className="tool-card">
              <h3 className="font-bold text-accent mb-2">📍 위치 정보</h3>
              <p className="text-sm text-text-muted">
                약국의 정확한 주소를 통해 길을 찾을 수 있습니다.
                GPS 네비게이션과 함께 사용하면 더욱 편리합니다.
              </p>
            </div>

            <div className="tool-card">
              <h3 className="font-bold text-accent mb-2">⏰ 영업시간 확인</h3>
              <p className="text-sm text-text-muted">
                약국의 정상 영업시간을 미리 확인하고 방문하세요.
                응급상황에는 24시간 약국을 찾아보세요.
              </p>
            </div>

            <div className="tool-card">
              <h3 className="font-bold text-accent mb-2">📞 전화 상담</h3>
              <p className="text-sm text-text-muted">
                약국 전화번호를 통해 미리 문의할 수 있습니다.
                처방약 준비 상황이나 의약품 재고를 확인할 수 있습니다.
              </p>
            </div>
          </div>

          <div className="bg-accent-light bg-opacity-20 border-2 border-accent border-opacity-30 rounded-lg p-6">
            <h3 className="font-bold text-accent mb-3">💡 약국 방문 팁</h3>
            <ul className="space-y-2 text-sm text-text">
              <li>• 처방약이 필요한 경우 미리 약국에 전화하여 재고를 확인하세요.</li>
              <li>• 약사와 복용 방법, 부작용에 대해 자유롭게 상담하세요.</li>
              <li>• 다른 약과의 상호작용에 대해 반드시 확인하세요.</li>
              <li>• 약국의 영업시간을 미리 확인한 후 방문하세요.</li>
              <li>• 특정 의약품이 없는 경우 다른 약국에 문의할 수 있습니다.</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
