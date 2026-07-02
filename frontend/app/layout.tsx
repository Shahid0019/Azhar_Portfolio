// app/layout.tsx
import type { Metadata } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import './globals.css'

// Components
import ClickSpark from '@/components/ClickSpark'
import { FloatingContact } from '@/components/common/FloatingContact'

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
  description: 'Premium cinematography services.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${cormorant.variable} antialiased bg-background text-foreground`}>
        {/* Wrap everything in your Context Provider */}
        <LoadingProvider>
          <GlobalLoader />
          
          {children}
          
          {/* Moved ClickSpark inside the body tag! */}
          <FloatingContact />
          <ClickSpark 
            sparkColor="#ffffff" 
            sparkCount={8} 
            sparkSize={4} 
          />
        </LoadingProvider>
      </body>
    </html>
  )
}