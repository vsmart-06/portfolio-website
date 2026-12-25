import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Pinyon_Script } from 'next/font/google'
import { profile } from '@/src/data/portfolio'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const pinyonScript = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--font-pinyon' })

export const metadata: Metadata = {
  title: `${profile.name}'s Website`,
  description: profile.summary,
  generator: 'v0.app',
  icons: {
    icon: { url: '/favicon.png' },
    apple: '/favicon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0A0A0A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${pinyonScript.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
