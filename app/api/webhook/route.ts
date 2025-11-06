import { NextRequest, NextResponse } from 'next/server'

// In-memory storage for messages (will reset on deployment)
let messages: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Handle incoming Telegram updates
    if (body.message) {
      const message = body.message
      messages.push({
        from: message.from.first_name || message.from.username || 'Unknown',
        text: message.text || '[No text]',
        date: message.date * 1000,
        chat_id: message.chat.id
      })

      // Keep only last 100 messages
      if (messages.length > 100) {
        messages = messages.slice(-100)
      }

      // Echo the message back
      const token = process.env.TELEGRAM_BOT_TOKEN
      if (token) {
        await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: message.chat.id,
            text: `You said: ${message.text}`
          })
        })
      }
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ ok: false, error: 'Internal error' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ status: 'Webhook endpoint active', messages: messages.length })
}
