import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import { Header } from '@/components/sections/header'
import { Footer } from '@/components/sections/footer'
import CursorUi from '@/components/ui/CursorUi'
import { FloatingContact } from '@/components/common/FloatingContact'
import ScrollToTop from '@/components/ui/Scrolltop'
// Global Loading Context
import { LoadingProvider } from '@/context/LoadingContext'
import { GlobalLoader } from '@/components/GlobalLoader'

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
    </>
  )
}