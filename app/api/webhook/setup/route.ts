import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { token, webhookUrl } = await request.json()

    if (!token || !webhookUrl) {
      return NextResponse.json({ success: false, error: 'Missing token or webhook URL' }, { status: 400 })
    }

    const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: webhookUrl })
    })

    const data = await response.json()

    return NextResponse.json({ success: data.ok, data })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to setup webhook' }, { status: 500 })
  }
}
