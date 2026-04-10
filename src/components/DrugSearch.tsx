'use client'

import { useState } from 'react'

interface Drug {
  itemName: string
  itemSeq: string
  efcyQesitm: string
  useMethodQesitm: string
  atpnWarnQesitm: string
  depositMethod: string
  company: string
}

interface PharmacyResult {
  dutyName: string
  dutyAddr: string
  dutyTel: string
  dutyTime1s?: string
  dutyTime1c?: string
}

export default function DrugSearch() {
  const [activeTab, setActiveTab] = useState<'search' | 'identify' | 'pharmacy'>('search')
  const [searchQuery, setSearchQuery] = useState('')
  const [symptomQuery, setSymptomQuery] = useState('')
  const [pillShape, setPillShape] = useState('')
  const [pillColor, setPillColor] = useState('')
  const [region, setRegion] = useState('')
  const [loading, setLoading] = useState(false)
  const [drugs, setDrugs] = useState<Drug[]>([])
  const [pharmacies, setPharmacies] = useState<PharmacyResult[]>([])
  const [error, setError] = useState('')

  const handleDrugSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) {
      setError('약 이름을 입력해주세요')
      return
    }

    setLoading(true)
    setError('')
    setDrugs([])

    try {
      const response = await fetch(`/api/drug-search?name=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      if (data.success) {
        setDrugs(data.drugs || [])
        if (!data.drugs || data.drugs.length === 0) {
          setError('검색 결과가 없습니다. 약 이름을 정확히 입력해주세요.')
        }
      } else {
        setError('검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
      }
    } catch (err) {
      setError('서버 연결 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleSymptomSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!symptomQuery.trim()) {
      setError('증상이나 효능을 입력해주세요')
      return
    }

    setLoading(true)
    setError('')
    setDrugs([])

    try {
      const response = await fetch(`/api/drug-search?symptom=${encodeURIComponent(symptomQuery)}`)
      const data = await response.json()
      if (data.success) {
        setDrugs(data.drugs || [])
        if (!data.drugs || data.drugs.length === 0) {
          setError('해당 증상의 약을 찾을 수 없습니다.')
        }
      } else {
        setError('검색 중 오류가 발생했습니다.')
      }
    } catch (err) {
      setError('서버 연결 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handlePharmacySearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!region.trim()) {
      setError('지역을 입력해주세요')
      return
    }

    setLoading(true)
    setError('')
    setPharmacies([])

    try {
      const response = await fetch(`/api/pharmacy-search?region=${encodeURIComponent(region)}`)
      const data = await response.json()
      if (data.success) {
        setPharmacies(data.pharmacies || [])
        if (!data.pharmacies || data.pharmacies.length === 0) {
          setError('해당 지역의 약국을 찾을 수 없습니다.')
        }
      } else {
        setError('검색 중 오류가 발생했습니다.')
      }
    } catch (err) {
      setError('서버 연결 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 border-b-2 border-card-border">
        <button
          onClick={() => setActiveTab('search')}
          className={`px-6 py-3 font-semibold transition-colors ${
            activeTab === 'search'
              ? 'text-accent border-b-4 border-accent -mb-0.5'
              : 'text-text-muted hover:text-accent'
          }`}
        >
          💊 약 검색
        </button>
        <button
          onClick={() => setActiveTab('identify')}
          className={`px-6 py-3 font-semibold transition-colors ${
            activeTab === 'identify'
              ? 'text-accent border-b-4 border-accent -mb-0.5'
              : 'text-text-muted hover:text-accent'
          }`}
        >
          🔍 알약 식별
        </button>
        <button
          onClick={() => setActiveTab('pharmacy')}
          className={`px-6 py-3 font-semibold transition-colors ${
            activeTab === 'pharmacy'
              ? 'text-accent border-b-4 border-accent -mb-0.5'
              : 'text-text-muted hover:text-accent'
          }`}
        >
          🏥 약국 찾기
        </button>
      </div>

      {/* Drug Search Tab */}
      {activeTab === 'search' && (
        <div className="space-y-6">
          <form onSubmit={handleDrugSearch} className="space-y-4">
            <div>
              <label className="block text-text font-semibold mb-2">약 이름 검색</label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="예: 타이레놀, 감기약, 소염진통제"
                className="tool-input"
              />
            </div>

            <div>
              <label className="block text-text font-semibold mb-2">증상/효능으로 검색</label>
              <input
                type="text"
                value={symptomQuery}
                onChange={(e) => setSymptomQuery(e.target.value)}
                placeholder="예: 두통, 소화불량, 감기"
                className="tool-input"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                onClick={handleDrugSearch}
                disabled={loading}
                className="tool-button flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '검색 중...' : '약 검색하기'}
              </button>
              <button
                type="submit"
                onClick={handleSymptomSearch}
                disabled={loading}
                className="tool-button flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '검색 중...' : '증상으로 검색'}
              </button>
            </div>
          </form>

          {error && (
            <div className="p-4 bg-red-500/10 border-2 border-red-300 rounded-lg text-red-700">
              {error}
            </div>
          )}

          <div className="space-y-3">
            {drugs.map((drug) => (
              <div key={drug.itemSeq} className="tool-card">
                <h3 className="text-lg font-bold text-accent mb-2">{drug.itemName}</h3>
                <p className="text-text-muted text-sm mb-2">
                  <span className="font-semibold">제조사:</span> {drug.company || '정보 없음'}
                </p>
                <div className="space-y-2 text-sm">
                  {drug.efcyQesitm && (
                    <div>
                      <span className="font-semibold text-text">효능:</span>
                      <p className="text-text-muted mt-1">{drug.efcyQesitm}</p>
                    </div>
                  )}
                  {drug.useMethodQesitm && (
                    <div>
                      <span className="font-semibold text-text">복용방법:</span>
                      <p className="text-text-muted mt-1">{drug.useMethodQesitm}</p>
                    </div>
                  )}
                  {drug.atpnWarnQesitm && (
                    <div>
                      <span className="font-semibold text-red-600">주의사항:</span>
                      <p className="text-red-500 mt-1 text-xs">{drug.atpnWarnQesitm}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pill Identification Tab */}
      {activeTab === 'identify' && (
        <div className="space-y-6">
          <div className="tool-card bg-blue-500/10 border-blue-300">
            <p className="text-blue-900">
              💡 <strong>알약 식별 팁:</strong> 알약 표면의 모양, 색상, 글씨나 기호를 확인하고 검색해보세요. 처방약과 일반의약품 모두 검색 가능합니다.
            </p>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-text font-semibold mb-2">알약 모양</label>
                <select
                  value={pillShape}
                  onChange={(e) => setPillShape(e.target.value)}
                  className="tool-input"
                >
                  <option value="">선택해주세요</option>
                  <option value="round">동그란 모양</option>
                  <option value="oval">타원형</option>
                  <option value="capsule">캡슐</option>
                  <option value="square">사각형</option>
                  <option value="other">기타</option>
                </select>
              </div>

              <div>
                <label className="block text-text font-semibold mb-2">알약 색상</label>
                <select
                  value={pillColor}
                  onChange={(e) => setPillColor(e.target.value)}
                  className="tool-input"
                >
                  <option value="">선택해주세요</option>
                  <option value="white">하얀색</option>
                  <option value="yellow">노란색</option>
                  <option value="red">빨간색</option>
                  <option value="blue">파란색</option>
                  <option value="green">녹색</option>
                  <option value="other">기타</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setError('알약 식별 기능은 준비 중입니다. 약 이름으로 검색해주세요.')}
              className="tool-button w-full"
            >
              알약 식별하기
            </button>
          </form>

          {error && (
            <div className="p-4 bg-yellow-500/10 border-2 border-yellow-300 rounded-lg text-yellow-700">
              {error}
            </div>
          )}
        </div>
      )}

      {/* Pharmacy Search Tab */}
      {activeTab === 'pharmacy' && (
        <div className="space-y-6">
          <form onSubmit={handlePharmacySearch} className="space-y-4">
            <div>
              <label className="block text-text font-semibold mb-2">지역 입력</label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="예: 서울 강남구, 부산 해운대구"
                className="tool-input"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="tool-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '검색 중...' : '약국 찾기'}
            </button>
          </form>

          {error && (
            <div className="p-4 bg-red-500/10 border-2 border-red-300 rounded-lg text-red-700">
              {error}
            </div>
          )}

          <div className="space-y-3">
            {pharmacies.map((pharmacy, idx) => (
              <div key={idx} className="tool-card">
                <h3 className="text-lg font-bold text-accent mb-2">{pharmacy.dutyName}</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-text-muted">
                    <span className="font-semibold">주소:</span> {pharmacy.dutyAddr}
                  </p>
                  <p className="text-text-muted">
                    <span className="font-semibold">전화:</span> {pharmacy.dutyTel}
                  </p>
                  {pharmacy.dutyTime1s && (
                    <p className="text-text-muted">
                      <span className="font-semibold">영업시간:</span> {pharmacy.dutyTime1s} ~ {pharmacy.dutyTime1c}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
