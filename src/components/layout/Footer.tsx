import { Link } from 'react-router-dom'
import { navLinks, site } from '@/config/site'
import { services } from '@/data/services'
import { SocialLinks } from '@/components/ui/Social'

const link = 'inline-block py-1.5 text-muted transition-colors hover:text-champagne'

export function ContactLines() {
  return (
    <ul>
      <li>{site.email ? <a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a> : <span className="block py-1.5 text-muted">Email coming soon</span>}</li>
      <li>{site.phone ? <a className={link} href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a> : <span className="block py-1.5 text-muted">Phone coming soon</span>}</li>
    </ul>
  )
}

export function Footer() {
  return (
    <footer className="relative border-t border-line/60 bg-ink">
      <div className="shell grid gap-x-8 gap-y-9 py-12 sm:gap-y-12 sm:py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr_1fr]">
        <div>
          <img src="/images/logo.webp" alt="Glory Tunes Custom Songs" width={842} height={520} loading="lazy" className="-ml-3 h-24 w-auto sm:h-32" />
          <p className="mt-5 max-w-xs text-muted">{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-lg font-medium">Explore</h2>
          <ul className="max-sm:columns-2">{navLinks.map(({ to, label }) => <li key={to}><Link to={to} className={link}>{label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services" className="max-sm:hidden">
          <h2 className="mb-3 text-lg font-medium">Our services</h2>
          <ul className="gap-x-6 sm:columns-2">{services.map((s) => <li key={s.id} className="break-inside-avoid"><Link to={`/services#${s.id}`} className={link}>{s.title.replace(/ Songs$/, '')}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 text-lg font-medium">Get in touch</h2>
          <ContactLines />
          <div className="mt-5"><SocialLinks /></div>
        </div>
      </div>
      <div className="shell"><p className="border-t border-line/60 py-6 text-sm text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p></div>
    </footer>
  )
}
