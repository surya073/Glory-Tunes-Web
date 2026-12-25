import { House, LayoutGrid, MessageCircle, Music, Plus } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { whatsappUrl } from '@/config/site'

const item = 'flex h-full flex-col items-center justify-center gap-1 text-xs transition active:scale-95'
const tab = ({ isActive }: { isActive: boolean }) => `${item} ${isActive ? 'text-champagne' : 'text-muted'}`

/** Thumb-reach navigation for phones held upright. The request form has its own bottom buttons. */
export function TabBar() {
  const { pathname } = useLocation()
  if (pathname === '/create') return null
  return (
    <nav aria-label="Quick links" className="tab-bar fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
      <ul className="grid h-16 grid-cols-5">
        <li><NavLink to="/" className={tab}><House size={21} aria-hidden />Home</NavLink></li>
        <li><NavLink to="/services" className={tab}><LayoutGrid size={21} aria-hidden />Services</NavLink></li>
        <li>
          <NavLink to="/create" className={`${item} text-champagne`}>
            <span className="-mt-7 grid size-13 place-items-center rounded-full bg-linear-to-r from-gold to-champagne text-ink shadow-gold ring-4 ring-ink"><Plus size={26} aria-hidden /></span>
            Create
          </NavLink>
        </li>
        <li><NavLink to="/creations" className={tab}><Music size={21} aria-hidden />Songs</NavLink></li>
        <li>
          {whatsappUrl
            ? <a href={whatsappUrl} target="_blank" rel="noreferrer" className={`${item} text-muted`}><MessageCircle size={21} aria-hidden />WhatsApp</a>
            : <NavLink to="/contact" className={tab}><MessageCircle size={21} aria-hidden />Contact</NavLink>}
        </li>
      </ul>
    </nav>
  )
}
