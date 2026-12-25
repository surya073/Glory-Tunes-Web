import type { ReactNode } from 'react'
import { MessageCircle } from 'lucide-react'
import { site, whatsappUrl } from '@/config/site'
import { ButtonLink } from './Button'

const links: { name: string; url: string | null; icon: ReactNode }[] = [
  { name: 'Instagram', url: site.social.Instagram, icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> },
  { name: 'WhatsApp', url: whatsappUrl, icon: <><path d="m3 21 1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></> },
  { name: 'Facebook', url: site.social.Facebook, icon: <path d="M14 21v-8h3l.5-3.5H14V7.5C14 6.4 14.5 6 15.6 6H18V3h-3c-3 0-4.5 1.7-4.5 4.3v2.2H7.5V13h3v8" /> },
]

export function SocialLinks() {
  const box = 'grid size-11 place-items-center rounded-full border border-line'
  return (
    <ul className="flex gap-3">
      {links.map(({ name, url, icon: shape }) => {
        const icon = <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{shape}</svg>
        return (
          <li key={name}>
            {url
              ? <a href={url} target="_blank" rel="noreferrer" aria-label={`Glory Tunes on ${name}`} className={`${box} transition-colors hover:border-orchid hover:bg-violet/40`}>{icon}</a>
              : <span role="img" aria-label={`${name}, link coming soon`} title={`${name}, coming soon`} className={`${box} text-muted opacity-60`}>{icon}</span>}
          </li>
        )
      })}
    </ul>
  )
}

export function WhatsAppCta() {
  return whatsappUrl
    ? <ButtonLink to={whatsappUrl} variant="outline"><MessageCircle size={18} /> Chat on WhatsApp</ButtonLink>
    : <p className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-dashed border-line px-6 text-muted"><MessageCircle size={18} /> WhatsApp number coming soon</p>
}
