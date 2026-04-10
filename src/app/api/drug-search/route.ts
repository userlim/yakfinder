import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const name = searchParams.get('name')
  const symptom = searchParams.get('symptom')

  if (!name && !symptom) {
    return NextResponse.json(
      { success: false, error: '약 이름 또는 증상을 입력해주세요' },
      { status: 400 }
    )
  }

  try {
    const serviceKey = process.env.DRUG_API_KEY || 'DEMO_KEY'
    const itemName = name || symptom || ''

    const apiUrl = new URL('https://apis.data.go.kr/1471000/DrbEasyDrugInfoService/getDrbEasyDrugList')
    apiUrl.searchParams.append('serviceKey', serviceKey)
    apiUrl.searchParams.append('itemName', itemName)
    apiUrl.searchParams.append('pageNo', '1')
    apiUrl.searchParams.append('numOfRows', '20')
    apiUrl.searchParams.append('type', 'json')

    const response = await fetch(apiUrl.toString(), {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`)
    }

    const data = await response.json()

    // Parse the response based on API structure
    const drugs = data.body?.items || []

    return NextResponse.json({
      success: true,
      drugs: drugs.map((drug: any) => ({
        itemName: drug.itemName || drug.ITEM_NAME || '',
        itemSeq: drug.itemSeq || drug.ITEM_SEQ || '',
        efcyQesitm: drug.efcyQesitm || drug.EFCY_QESITM || '',
        useMethodQesitm: drug.useMethodQesitm || drug.USE_METHOD_QESITM || '',
        atpnWarnQesitm: drug.atpnWarnQesitm || drug.ATPN_WARN_QESITM || '',
        depositMethod: drug.depositMethod || drug.DEPOSIT_METHOD || '',
        company: drug.company || drug.COMPANY || '',
      })),
      total: data.body?.totalCount || 0,
    })
  } catch (error) {
    console.error('Drug search error:', error)
    return NextResponse.json(
      {
        success: false,
        error: '의약품 검색 중 오류가 발생했습니다',
        drugs: [],
      },
      { status: 500 }
    )
  }
}
