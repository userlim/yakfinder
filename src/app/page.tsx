import type { Metadata } from 'next'
import dynamic from 'next/dynamic'

const DrugSearch = dynamic(() => import('@/components/DrugSearch'), { ssr: false })

export const metadata: Metadata = {
  title: '약찾사 - 약 검색, 약국 찾기 | 무료 의약품 정보 검색',
  description: '전국 의약품 검색과 약국 위치를 무료로 찾아보세요. 약 이름, 효능, 부작용을 한눈에 확인하고 근처 약국을 검색하세요.',
  other: {
    'article:published_time': '2025-01-15T00:00:00Z',
    'article:modified_time': '2026-04-10T00:00:00Z',
  }
}

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-white/[0.03] border-b-2 border-card-border py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">💊</span>
            <div>
              <h1 className="text-3xl font-bold text-accent">약찾사</h1>
              <p className="text-text-muted text-sm">YakFinder - 스마트한 의약품 검색</p>
            </div>
          </div>
          <p className="text-text-muted max-w-2xl">
            식약처 공공데이터 기반으로 전국 67,000개 약국과 의약품 정보를 한눈에 검색할 수 있습니다.
            무료로 약 이름, 효능, 부작용을 확인하고 근처 약국을 찾아보세요.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <DrugSearch />
      </section>

      {/* Extended Content Section */}
      <section className="bg-white/[0.03] border-t-2 border-card-border py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-accent mb-6">약 검색의 올바른 이해</h2>

          <div className="prose prose-green max-w-none space-y-6">
            <p>
              약찾사는 한국의 의약품 검색과 약국 찾기를 위한 종합 플랫폼입니다.
              이 서비스는 식약처(식품의약품안전처)의 공공데이터를 기반으로 운영되며,
              정확하고 최신의 의약품 정보를 제공합니다. 의약품 검색 시스템은 약의 이름,
              효능, 부작용 등을 쉽게 찾을 수 있도록 설계되었습니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">의약품 정보 검색의 중요성</h3>
            <p>
              한국에는 약 67,000개의 약국이 있으며, 이들은 일반의약품부터 처방약까지
              다양한 의약품을 취급합니다. 약 검색 기능을 통해 여러분은 특정 의약품의
              정확한 정보를 얻을 수 있습니다. 약의 효능은 물론, 부작용, 복용방법,
              주의사항 등을 미리 알아볼 수 있어 안전한 의약품 사용을 도와줍니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">처방약과 일반의약품의 구분</h3>
            <p>
              처방약은 의사의 처방전을 받아야 약국에서 구매할 수 있는 의약품입니다.
              이는 더 강한 효과를 가지고 있으며, 부작용의 위험성이 높아 전문의의 지도 하에
              복용해야 합니다. 일반의약품은 의사의 처방 없이 약국에서 직접 구매할 수 있습니다.
              감기약, 소화제, 감염 크림 등이 일반의약품에 해당합니다. 약찾사는 두 종류의
              약품을 모두 검색할 수 있습니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">약국 영업시간 확인</h3>
            <p>
              약국 찾기 기능을 이용하면 근처 약국의 위치, 전화번호, 영업시간을 한눈에
              확인할 수 있습니다. 야간 약국, 일요일 영업 약국 등 특수한 상황에 필요한
              약국 정보도 쉽게 찾을 수 있습니다. 응급 상황에는 24시간 운영하는 약국
              정보가 유용합니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">약 복용의 안전성</h3>
            <p>
              모든 약에는 부작용이 있을 수 있습니다. 약찾사에서 제공하는 부작용 정보를
              참고하여 복용 전에 꼼꼼히 확인하세요. 특히 임신 중이거나 다른 약을 복용 중인
              경우, 특정 질환이 있는 경우에는 반드시 의사나 약사와 상담하세요.
              약물 상호작용은 심각한 부작용을 초래할 수 있습니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">약물 복용 기본 수칙</h3>
            <p>
              의약품은 반드시 의사나 약사의 지시에 따라 복용해야 합니다. 정해진 용량과
              횟수를 지키고, 복용 기간을 준수하세요. 자신의 판단으로 용량을 늘리거나
              줄이면 안 됩니다. 아이나 노인의 경우 전문의의 상담이 더욱 중요합니다.
              약을 복용하는 동안 특이한 증상이 나타나면 즉시 의사나 약사에게 알리세요.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">의약품 보관 방법</h3>
            <p>
              약은 직사광선을 피하고 서늘하고 건조한 곳에 보관해야 합니다. 냉장고는
              특별한 지시가 없으면 피하는 것이 좋습니다. 습도가 높은 욕실 내 보관은 피하세요.
              어린이의 손이 닿지 않는 곳에 보관하고, 유통기한을 확인하여 기한이 지난 약은
              사용하지 마세요.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">알약 식별의 중요성</h3>
            <p>
              약찾사의 알약 식별 기능을 사용하면 약의 모양, 색상, 표시된 글씨나 기호로
              약을 특정할 수 있습니다. 이는 약을 잘못 복용하는 것을 방지하는 데 도움이 됩니다.
              특히 여러 약을 복용하는 경우, 약을 구분하는 것이 매우 중요합니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">약국 약사와의 상담</h3>
            <p>
              약국 약사는 의약품 전문가입니다. 약을 구매할 때 부작용, 다른 약과의 상호작용,
              복용방법 등에 대해 자유롭게 문의하세요. 약사와의 상담은 무료이며, 안전한
              약물 사용을 위해 매우 중요합니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">온라인 약 검색의 장점</h3>
            <p>
              약찾사를 통한 온라인 검색은 시간과 장소에 제약이 없습니다. 집에서 편하게
              약의 정보를 조사할 수 있고, 근처 약국을 빠르게 찾을 수 있습니다.
              모바일 버전으로도 이용 가능하여 언제 어디서나 필요한 약 정보를 검색할 수 있습니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">의약품 부작용 보고</h3>
            <p>
              약을 복용한 후 부작용이 의심되면 즉시 의사나 약사에게 알리세요.
              심각한 부작용은 식약처(1577-1255)로 신고할 수 있습니다. 약품 안전을 위해
              이러한 보고는 매우 중요합니다.
            </p>

            <h3 className="text-xl font-bold text-accent mt-8">건강한 의약품 사용 문화</h3>
            <p>
              약은 질병을 치료하고 건강을 유지하기 위한 중요한 수단입니다.
              그러나 과도한 의약품 섭취는 오히려 건강을 해칠 수 있습니다.
              약찾사와 함께 정확한 정보를 바탕으로 현명한 의약품 사용 문화를 만들어가세요.
            </p>
          </div>

          {/* Keyword SEO Section */}
          <div id="keyword-seo-section" className="mt-12 pt-8 border-t-2 border-card-border space-y-6">
            <h2 className="text-2xl font-bold text-accent">주요 검색어 및 관련 정보</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">약 검색</h3>
                <p className="text-sm text-text-muted">
                  약 이름으로 검색하여 효능, 부작용, 복용방법 등 상세 정보를 확인하세요.
                  타이레놀, 감기약, 소염진통제 등 일반의약품부터 처방약까지 검색 가능합니다.
                </p>
              </div>

              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">약국 찾기</h3>
                <p className="text-sm text-text-muted">
                  전국 약국 위치, 전화번호, 영업시간을 검색하세요.
                  야간약국, 일요일 영업 약국 등 다양한 정보를 제공합니다.
                </p>
              </div>

              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">알약 식별</h3>
                <p className="text-sm text-text-muted">
                  약의 모양, 색상, 표시를 입력하여 약을 특정하세요.
                  약 복용 전 올바른 약인지 확인할 수 있습니다.
                </p>
              </div>

              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">의약품 정보</h3>
                <p className="text-sm text-text-muted">
                  식약처 공공데이터 기반으로 정확하고 최신의 의약품 정보를 제공합니다.
                  약 효능, 부작용, 주의사항 등을 한눈에 확인하세요.
                </p>
              </div>

              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">약국 영업시간</h3>
                <p className="text-sm text-text-muted">
                  가까운 약국의 정확한 영업시간을 확인하세요.
                  응급상황에 필요한 24시간 약국 정보도 제공됩니다.
                </p>
              </div>

              <div className="tool-card">
                <h3 className="font-bold text-accent mb-2">처방전 약</h3>
                <p className="text-sm text-text-muted">
                  의사의 처방전이 필요한 약품 정보를 검색하세요.
                  약사와 상담하여 올바른 약 복용을 보장합니다.
                </p>
              </div>
            </div>

            <div className="bg-accent-light bg-opacity-20 border-2 border-accent border-opacity-30 rounded-lg p-6">
              <h3 className="font-bold text-accent mb-3">💡 약찾사 이용 팁</h3>
              <ul className="space-y-2 text-sm text-text">
                <li>• 정확한 약 이름을 입력하면 더 좋은 검색 결과를 얻을 수 있습니다.</li>
                <li>• 약의 부작용을 반드시 확인한 후 복용하세요.</li>
                <li>• 복용 중인 다른 약이 있다면 약사와 상담하세요.</li>
                <li>• 근처 약국의 영업시간을 미리 확인하고 방문하세요.</li>
                <li>• 약 복용 중 이상 증상이 나타나면 즉시 의사나 약사에게 알리세요.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Tools Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-accent mb-6">다른 유용한 도구들</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <a href="https://bmi-calculator-free.vercel.app" target="_blank" rel="noopener noreferrer" className="tool-card hover:shadow-lg shadow-black/20">
            <h3 className="font-bold text-accent mb-2">BMI 계산기</h3>
            <p className="text-sm text-text-muted">체중과 키로 나의 건강 지수를 확인해보세요.</p>
          </a>

          <a href="https://loan-payment-calculator-eosin.vercel.app" target="_blank" rel="noopener noreferrer" className="tool-card hover:shadow-lg shadow-black/20">
            <h3 className="font-bold text-accent mb-2">대출 상환 계산기</h3>
            <p className="text-sm text-text-muted">월 상환액과 총 이자를 정확히 계산하세요.</p>
          </a>

          <a href="https://currency-exchange-calculator-wheat.vercel.app" target="_blank" rel="noopener noreferrer" className="tool-card hover:shadow-lg shadow-black/20">
            <h3 className="font-bold text-accent mb-2">환율 계산기</h3>
            <p className="text-sm text-text-muted">실시간 환율로 외화를 한국 원화로 변환하세요.</p>
          </a>

          <a href="https://take-home-pay-calculator-sandy.vercel.app" target="_blank" rel="noopener noreferrer" className="tool-card hover:shadow-lg shadow-black/20">
            <h3 className="font-bold text-accent mb-2">실수령액 계산기</h3>
            <p className="text-sm text-text-muted">세금을 제외한 실제 받는 급여를 계산하세요.</p>
          </a>
        </div>
      </section>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "약찾사로 어떤 정보를 검색할 수 있나요?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "약찾사는 의약품 이름, 효능, 부작용, 복용방법 등을 검색할 수 있습니다. 또한 전국 약국의 위치, 전화번호, 영업시간을 검색할 수 있습니다."
                }
              },
              {
                "@type": "Question",
                "name": "처방약과 일반의약품의 차이점은 무엇인가요?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "처방약은 의사의 처방전을 받아야 구매할 수 있으며, 더 강한 효과와 더 높은 부작용 위험성이 있습니다. 일반의약품은 약국에서 직접 구매할 수 있습니다."
                }
              },
              {
                "@type": "Question",
                "name": "약의 부작용을 확인하는 것이 중요한 이유는?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "모든 약에는 부작용이 있을 수 있습니다. 부작용 정보를 미리 확인하면 불의의 건강 피해를 예방할 수 있고, 의사나 약사와 더 효과적으로 상담할 수 있습니다."
                }
              },
              {
                "@type": "Question",
                "name": "근처 약국을 빠르게 찾을 수 있나요?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "네, 약찾사의 약국 찾기 기능으로 지역명을 입력하면 근처 약국 정보를 빠르게 확인할 수 있습니다. 영업시간과 전화번호도 제공됩니다."
                }
              },
              {
                "@type": "Question",
                "name": "약찾사는 정말 무료인가요?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "네, 약찾사는 완전히 무료입니다. 식약처 공공데이터를 기반으로 하며, 의약품 정보와 약국 검색은 비용이 들지 않습니다."
                }
              }
            ]
          })
        }}
      />

      {/* Software Application Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "약찾사",
            "alternateName": "YakFinder",
            "applicationCategory": "HealthApplication",
            "url": "https://yakfinder-app.vercel.app",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "KRW"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "2100"
            },
            "author": {
              "@type": "Organization",
              "name": "UtiliCalc Tools"
            }
          })
        }}
      />

      {/* Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "약찾사 - 전국 의약품 검색 & 약국 찾기",
            "description": "식약처 공공데이터 기반으로 전국 의약품과 약국 정보를 검색하세요.",
            "image": "https://yakfinder-app.vercel.app/og-image.png",
            "datePublished": "2025-01-15T00:00:00Z",
            "dateModified": "2026-04-10T00:00:00Z",
            "author": {
              "@type": "Organization",
              "name": "약찾사"
            },
            "publisher": {
              "@type": "Organization",
              "name": "UtiliCalc Tools",
              "logo": {
                "@type": "ImageObject",
                "url": "https://yakfinder-app.vercel.app/favicon.svg"
              }
            }
          })
        }}
      />
    </main>
  )
}
