import type { ReactNode } from 'react'

import AnnouncementBar from './AnnouncementBar'
import Navbar from './Navbar'
import Footer from './Footer'
import BackToTop from '../common/BackToTop'

interface PageLayoutProps {
  children: ReactNode
}

function PageLayout({ children }: PageLayoutProps) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />

      <main>{children}</main>

      <Footer />
      <BackToTop />
    </>
  )
}

export default PageLayout