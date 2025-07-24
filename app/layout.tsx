import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pc-Builder-Pro',
  description: '',
  generator: '',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
