import type { Metadata } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import '../globals.css'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import { Header } from '@/components/sections/header'
import { Footer } from '@/components/sections/footer'
import CursorUi from '@/components/ui/CursorUi'
import { FloatingContact } from '@/components/common/FloatingContact'

import ScrollToTop from '@/components/ui/Scrolltop'
// Global Loading Context
import { LoadingProvider } from '@/context/LoadingContext'
import { GlobalLoader } from '@/components/GlobalLoader'
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: 'Obsidian Visuals | Cinematographer',
  description: 'Premium cinematography services for commercials, films, music videos, and brand storytelling.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${cormorant.variable} antialiased bg-background text-foreground relative flex flex-col min-h-screen`}>
        
        {/* EVERYTHING THAT SCROLLS GOES INSIDE HERE */}
        <SmoothScrollProvider>
          <ScrollToTop />
          <LoadingProvider>
            <GlobalLoader />
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          </LoadingProvider>
        </SmoothScrollProvider>

        {/* EVERYTHING THAT FLOATS GOES OUTSIDE HERE */}
        <FloatingContact />
        <CursorUi />
        <FloatingContact/>
      </body>
    </html>
  )
}