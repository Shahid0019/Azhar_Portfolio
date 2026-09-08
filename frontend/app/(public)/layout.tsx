import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import { Header } from '@/components/sections/header'
import { Footer } from '@/components/sections/footer'
import CursorUi from '@/components/ui/CursorUi'
import { FloatingContact } from '@/components/common/FloatingContact'
import ScrollToTop from '@/components/ui/Scrolltop'

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      {/* EVERYTHING THAT SCROLLS GOES INSIDE HERE */}
      <SmoothScrollProvider>
        <ScrollToTop />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </SmoothScrollProvider>

      {/* EVERYTHING THAT FLOATS GOES OUTSIDE HERE */}
      <FloatingContact />
      <CursorUi />
    </>
  )
}