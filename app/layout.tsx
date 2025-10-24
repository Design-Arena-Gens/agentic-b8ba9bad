import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Luxe Hair Salon - Premium Hair Styling & Care',
  description: 'Experience luxury hair care with our expert stylists. Cuts, colors, treatments, and more.',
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
