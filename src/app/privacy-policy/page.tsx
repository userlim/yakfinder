import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '개인정보 처리방침 | 약찾사',
  description: '약찾사의 개인정보 처리 관련 정책입니다.',
  robots: {
    index: false,
    follow: true,
  }
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-bg">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-accent mb-8">개인정보 처리방침</h1>

        <div className="bg-white/[0.03] border-2 border-card-border rounded-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">1. 개인정보 수집</h2>
            <p className="text-text-muted mb-4">
              약찾사는 서비스 제공을 위해 필요한 최소한의 개인정보만 수집합니다.
            </p>
            <ul className="space-y-2 text-text">
              <li>• 검색 키워드 및 사용 로그</li>
              <li>• 기기 정보 (브라우저, OS 등)</li>
              <li>• IP 주소</li>
              <li>• 쿠키 및 유사 기술을 통한 정보</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">2. 개인정보 이용</h2>
            <p className="text-text-muted">
              수집된 개인정보는 다음의 목적으로만 이용됩니다:
            </p>
            <ul className="space-y-2 text-text mt-3">
              <li>• 서비스 제공 및 개선</li>
              <li>• 사용자 분석 및 통계</li>
              <li>• 광고 맞춤화</li>
              <li>• 법적 의무 이행</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">3. 정보 보호</h2>
            <p className="text-text-muted">
              약찾사는 개인정보를 안전하게 보호하기 위해 최선을 다합니다.
              정보는 암호화되어 저장되며, 접근 권한이 제한됩니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">4. 제3자 공유</h2>
            <p className="text-text-muted">
              사용자의 명시적 동의 없이 개인정보를 제3자에게 공유하지 않습니다.
              단, 법적 요구가 있을 경우는 예외입니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">5. 쿠키 사용</h2>
            <p className="text-text-muted">
              약찾사는 사용자 경험 개선을 위해 쿠키를 사용합니다.
              브라우저 설정에서 쿠키 수용을 거절할 수 있으나, 일부 기능이 제한될 수 있습니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">6. 사용자 권리</h2>
            <p className="text-text-muted">
              개인정보 접근, 수정, 삭제를 요청할 수 있습니다.
              요청은 이메일을 통해 언제든지 제출할 수 있습니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">7. 정책 변경</h2>
            <p className="text-text-muted">
              이 정책은 필요에 따라 변경될 수 있습니다.
              중요한 변경사항은 사전에 공지됩니다.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-accent mb-4">8. 문의</h2>
            <p className="text-text-muted">
              개인정보 처리에 관한 문의가 있으시면 contact@yakfinder.app으로 문의해주세요.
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
