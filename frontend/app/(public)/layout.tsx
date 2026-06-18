import type { Metadata } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import '../globals.css'
// import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import { Header } from '@/components/sections/header'
import { Footer } from '@/components/sections/footer'
import { FloatingContact } from '@/components/common/FloatingContact'
import ClickSpark from '@/components/ClickSpark'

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
        {/* <SmoothScrollProvider> */}
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        {/* </SmoothScrollProvider> */}

        {/* EVERYTHING THAT FLOATS GOES OUTSIDE HERE */}
        <FloatingContact />
        <ClickSpark
          sparkColor="#ffffff"
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={400}
        />
        
      </body>
    </html>
  )
}