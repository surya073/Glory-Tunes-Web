import { lazy, Suspense, useEffect, useRef } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { TabBar } from '@/components/layout/TabBar'
import { Ribbon } from '@/components/ui/Ribbon'
import { getSeo } from '@/data/seo'
import Home from '@/pages/Home'
import { PlayerBar } from '@/player/PlayerBar'
import { PlayerProvider, usePlayer } from '@/player/PlayerContext'

const About = lazy(() => import('@/pages/About'))
const Services = lazy(() => import('@/pages/Services'))
const HowItWorks = lazy(() => import('@/pages/HowItWorks'))
const Creations = lazy(() => import('@/pages/Creations'))
const Contact = lazy(() => import('@/pages/Contact'))
const Create = lazy(() => import('@/pages/Create'))
const NotFound = lazy(() => import('@/pages/NotFound'))

/** Keeps the head right while visitors move between pages; prerendering sets the first one. */
function updateHead(path: string) {
  const { title, description } = getSeo(path)
  document.title = title
  document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', window.location.origin + path)
}

function PageLoader() {
  return <div role="status" aria-label="Loading page" className="grid min-h-screen place-items-center"><Ribbon className="w-48" /></div>
}

/** Rendered beside the page inside Suspense, so it runs once the page has loaded. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()
  const lastPath = useRef<string | null>(null)
  useEffect(() => {
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    updateHead(pathname)
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: samePage ? 'auto' : 'instant' })
    // On back, forward and reload the browser restores the old position itself.
    else if (navigation !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, navigation])
  return null
}

function Shell() {
  const location = useLocation()
  const { track } = usePlayer()
  return (
    <>
      <a href="#main" className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-full bg-champagne px-5 py-3 font-medium text-ink focus:translate-y-0">Skip to content</a>
      <Header />
      <Suspense fallback={<PageLoader />}>
        <motion.main id="main" key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/creations" element={<Creations />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/create" element={<Create />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
        <ScrollManager />
        <Footer />
      </Suspense>
      <div className={track ? 'h-32 md:h-28' : ''} />
      <div className="h-[var(--tabbar,0px)]" />
      <PlayerBar />
      <TabBar />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PlayerProvider>
        <Shell />
      </PlayerProvider>
    </MotionConfig>
  )
}
