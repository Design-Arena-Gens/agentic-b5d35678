import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Telegram Bot',
  description: 'Simple Telegram Bot',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
