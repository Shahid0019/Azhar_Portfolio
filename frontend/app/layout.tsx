// app/layout.tsx
import type { Metadata } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import './globals.css'

// Components
import { FloatingContact } from '@/components/common/FloatingContact'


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
          {children}
          
      </body>
    </html> 
  )
}