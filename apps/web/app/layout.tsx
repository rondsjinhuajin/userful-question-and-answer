import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Useful Question And Answer',
  description: 'A modern question and answer assessment component',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}

