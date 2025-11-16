import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SAR - حجز القطار',
  description: 'نظام حجز قطارات الخطوط الحديدية السعودية',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}

