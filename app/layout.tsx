import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Peptide Profit Academy - Master the Peptide Business',
  description: 'Transform your life with the ultimate peptide business education. Learn proven strategies to build a profitable peptide empire.',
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
