// ============================================
// FILE 6: app/layout.tsx
// ============================================
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Geely Andalan - Dealer Resmi Mobil Geely',
  description: 'Dealer resmi mobil Geely Indonesia dengan harga terbaik dan pelayanan profesional',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}