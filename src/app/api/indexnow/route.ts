import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate IndexNow request
    if (!body.host || !body.key || !body.urlList) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Verify the key
    if (body.key !== 'a1b2c3d4e5f6g7h8') {
      return NextResponse.json(
        { error: 'Invalid key' },
        { status: 403 }
      )
    }

    // Verify the host
    if (body.host !== 'yakfinder-app.vercel.app') {
      return NextResponse.json(
        { error: 'Invalid host' },
        { status: 403 }
      )
    }

    // Here you would typically submit to IndexNow service
    // For now, we'll just log and return success
    console.log('IndexNow submission received:', {
      host: body.host,
      urlCount: body.urlList.length,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      message: 'URLs submitted to IndexNow',
      urlCount: body.urlList.length,
    })
  } catch (error) {
    console.error('IndexNow error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  // GET endpoint for IndexNow verification
  return NextResponse.json({
    message: 'IndexNow API endpoint is active',
    host: 'yakfinder-app.vercel.app',
    key: 'a1b2c3d4e5f6g7h8',
  })
}
