import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const region = searchParams.get('region')

  if (!region) {
    return NextResponse.json(
      { success: false, error: '지역을 입력해주세요' },
      { status: 400 }
    )
  }

  try {
    const serviceKey = process.env.PHARMACY_API_KEY || 'DEMO_KEY'

    const apiUrl = new URL('https://apis.data.go.kr/B552657/ErmctInsttInfoInqireService/getParmacyListInfoInqire')
    apiUrl.searchParams.append('serviceKey', serviceKey)
    apiUrl.searchParams.append('Q0', region)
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
    const pharmacies = data.body?.items || []

    return NextResponse.json({
      success: true,
      pharmacies: pharmacies.map((pharmacy: any) => ({
        dutyName: pharmacy.dutyName || pharmacy.DUTY_NAME || '',
        dutyAddr: pharmacy.dutyAddr || pharmacy.DUTY_ADDR || '',
        dutyTel: pharmacy.dutyTel || pharmacy.DUTY_TEL || '',
        dutyTime1s: pharmacy.dutyTime1s || pharmacy.DUTY_TIME1S || '',
        dutyTime1c: pharmacy.dutyTime1c || pharmacy.DUTY_TIME1C || '',
        wgs84Lat: pharmacy.wgs84Lat || pharmacy.WGS84_LAT || '',
        wgs84Logt: pharmacy.wgs84Logt || pharmacy.WGS84_LOGT || '',
      })),
      total: data.body?.totalCount || 0,
    })
  } catch (error) {
    console.error('Pharmacy search error:', error)
    return NextResponse.json(
      {
        success: false,
        error: '약국 검색 중 오류가 발생했습니다',
        pharmacies: [],
      },
      { status: 500 }
    )
  }
}
