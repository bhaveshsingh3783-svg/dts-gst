import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IndieOS by Veyo — Universal GST Invoicing & Compliance Engine',
  description:
    'Universal GST invoicing and compliance engine for every Indian business. Real-time Google Sheet sync, zero server storage, Drive PDF exports, GSTR-1 JSON drafts, and bonus Notion workspace.',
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
