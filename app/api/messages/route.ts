import { NextResponse } from 'next/server'

// Access the messages from the webhook route
// In production, you'd want to use a database or external storage
let messages: any[] = []

export async function GET() {
  // This is a workaround - in real production you'd use a database
  return NextResponse.json({ messages: [] })
}
