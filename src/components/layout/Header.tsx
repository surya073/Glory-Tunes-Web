import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '@/config/site'
import { ButtonLink } from '@/components/ui/Button'
import { WhatsAppCta } from '@/components/ui/Social'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    // Close if the window grows past the mobile breakpoint, or scrolling stays locked.
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onDesktop = () => setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onDesktop)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`relative z-10 border-b transition-colors duration-300 ${scrolled || open ? 'border-white/10 bg-ink backdrop-blur-xl lg:bg-ink/90' : 'border-transparent'}`}>
        <div className="shell flex h-18 items-center justify-between gap-4 sm:h-20">
          <Link to="/" className="flex items-center gap-3" aria-label="Glory Tunes home">
            <img src="/images/mark.webp" alt="" width={708} height={300} className="h-8 w-auto sm:h-10" />
            <span className="font-display text-xl font-semibold tracking-tight whitespace-nowrap">Glory Tunes</span>
          </Link>
          <nav aria-label="Main" className="hidden gap-6 lg:flex xl:gap-8">
            {navLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `relative py-2 text-[0.95rem] whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:rounded-full after:bg-linear-to-r after:from-orchid after:to-champagne after:transition-transform after:duration-300 hover:text-ivory hover:after:scale-x-100 ${isActive ? 'text-ivory after:scale-x-100' : 'text-ivory/75 after:scale-x-0'}`}>{label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ButtonLink to="/create" className="min-h-11! px-5! py-2! text-[0.95rem] whitespace-nowrap max-sm:hidden">Create Your Song</ButtonLink>
            <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-white/10 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav" aria-label="Mobile" className="fixed inset-0 overflow-y-auto bg-ink px-6 pt-26 pb-10 lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          >
            <ul>
              {navLinks.map(({ to, label }, i) => (
                <motion.li key={to} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.045 }}>
                  <NavLink to={to} onClick={() => setOpen(false)} className={({ isActive }) => `block border-b border-line/60 py-4 font-display text-2xl font-medium ${isActive ? 'text-champagne' : ''}`}>{label}</NavLink>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3"><ButtonLink to="/create">Create Your Song</ButtonLink><WhatsAppCta /></div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
