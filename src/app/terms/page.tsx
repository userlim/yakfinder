import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '이용약관 | 약찾사',
  description: '약찾사의 이용약관입니다.',
  robots: {
    index: false,
    follow: true,
  }
}

export default function Terms() {
  return (
    <main className="min-h-screen bg-bg">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-accent mb-8">이용약관</h1>

        <div className="bg-white/[0.03] border-2 border-card-border rounded-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">1. 서비스 개요</h2>
            <p className="text-text-muted">
              약찾사는 식약처 공공데이터를 기반으로 의약품 정보와 약국 위치를 검색하는 서비스를 제공합니다.
              이 서비스는 정보 제공 목적으로만 제공되며, 의료 상담 서비스가 아닙니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">2. 서비스 이용 조건</h2>
            <ul className="space-y-2 text-text">
              <li>• 이 서비스는 정보 검색 목적으로만 사용해야 합니다.</li>
              <li>• 서비스를 통해 제공되는 정보는 참고용이며, 의료 전문가의 조언을 대체할 수 없습니다.</li>
              <li>• 불법적인 목적으로 서비스를 사용할 수 없습니다.</li>
              <li>• 서비스의 정상 운영을 방해하는 행위는 금지됩니다.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">3. 의료 면책</h2>
            <p className="text-text-muted">
              약찾사에서 제공하는 정보는 교육 목적으로만 제공됩니다.
              의약품 복용에 관한 결정은 반드시 의사나 약사와 상담한 후에 내려야 합니다.
              약찾사는 서비스 정보로 인한 어떠한 건강 문제에 대해서도 책임지지 않습니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">4. 정보의 정확성</h2>
            <p className="text-text-muted">
              약찾사는 제공되는 정보의 정확성을 위해 노력하지만, 정보의 완전성이나 정확성을 보장하지 않습니다.
              정보는 정기적으로 업데이트되지만 시간 차이가 발생할 수 있습니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">5. 서비스 변경 및 중단</h2>
            <p className="text-text-muted">
              약찾사는 서비스를 예고 없이 변경하거나 중단할 수 있습니다.
              서비스 중단이나 변경으로 인한 손실에 대해 책임지지 않습니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">6. 제한 및 책임</h2>
            <p className="text-text-muted">
              약찾사는 다음에 대해 책임지지 않습니다:
            </p>
            <ul className="space-y-2 text-text mt-3">
              <li>• 서비스 이용으로 인한 간접적 손해</li>
              <li>• 제3자로 인한 피해</li>
              <li>• 서비스 정보의 오류로 인한 손해</li>
              <li>• 약물 복용 결정으로 인한 건강 문제</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">7. 지적재산권</h2>
            <p className="text-text-muted">
              약찾사의 모든 콘텐츠는 저작권으로 보호됩니다.
              명시적 동의 없이 콘텐츠를 복제하거나 배포할 수 없습니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">8. 약관 변경</h2>
            <p className="text-text-muted">
              약찬사는 이 약관을 언제든지 변경할 수 있습니다.
              변경사항은 서비스에 게시되며, 변경사항 게시 후 지속적 이용은 동의를 의미합니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">9. 준거법</h2>
            <p className="text-text-muted">
              이 약관은 대한민국 법률에 따라 해석되며, 분쟁은 관할 법원에서 처리됩니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">10. 문의</h2>
            <p className="text-text-muted">
              이용약관에 관한 문의가 있으시면 contact@yakfinder.app으로 문의해주세요.
            </p>
          </section>

          <div className="bg-accent-light bg-opacity-20 border-2 border-accent border-opacity-30 rounded-lg p-4 mt-8">
            <p className="text-sm text-text">
              <strong>최종 수정일:</strong> 2026년 4월 10일
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
