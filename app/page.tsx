'use client'

import { useState } from 'react'

export default function Home() {
  const [token, setToken] = useState('')
  const [webhookUrl, setWebhookUrl] = useState('')
  const [status, setStatus] = useState('')
  const [messages, setMessages] = useState<any[]>([])

  const setupWebhook = async () => {
    setStatus('Setting up webhook...')
    try {
      const response = await fetch('/api/webhook/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, webhookUrl })
      })
      const data = await response.json()
      setStatus(data.success ? 'Webhook set up successfully!' : 'Failed to set up webhook')
    } catch (error) {
      setStatus('Error setting up webhook')
    }
  }

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/messages')
      const data = await response.json()
      setMessages(data.messages || [])
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  return (
    <main style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Telegram Bot Dashboard</h1>

      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2>Setup Bot</h2>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Bot Token:</label>
          <input
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Enter your Telegram bot token"
            style={{ width: '100%', padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Webhook URL:</label>
          <input
            type="text"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            placeholder="https://agentic-b5d35678.vercel.app/api/webhook"
            style={{ width: '100%', padding: '8px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
        <button
          onClick={setupWebhook}
          style={{ padding: '10px 20px', backgroundColor: '#0088cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Setup Webhook
        </button>
        {status && <p style={{ marginTop: '10px', color: status.includes('success') ? 'green' : 'red' }}>{status}</p>}
      </div>

      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2>Received Messages</h2>
        <button
          onClick={fetchMessages}
          style={{ padding: '10px 20px', backgroundColor: '#0088cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '15px' }}
        >
          Refresh Messages
        </button>
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {messages.length === 0 ? (
            <p>No messages yet</p>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} style={{ padding: '10px', marginBottom: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                <strong>{msg.from}:</strong> {msg.text}
                <br />
                <small style={{ color: '#666' }}>{new Date(msg.date).toLocaleString()}</small>
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3>How to use:</h3>
        <ol>
          <li>Create a bot with @BotFather on Telegram and get your bot token</li>
          <li>Enter the bot token above</li>
          <li>Set webhook URL to: https://agentic-b5d35678.vercel.app/api/webhook</li>
          <li>Click "Setup Webhook"</li>
          <li>Send messages to your bot on Telegram</li>
          <li>Click "Refresh Messages" to see received messages</li>
        </ol>
      </div>
    </main>
  )
}
