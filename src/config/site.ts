/**
 * Business details. Every `null` is a placeholder: fill it in and the matching
 * link, button or contact line switches on across the whole site.
 */
export const site = {
  name: 'Glory Tunes',
  tagline: 'Custom Songs',
  description: 'Original songs made from your memories, your people and your most important days.',
  /** Shown publicly, e.g. 'hello@example.com' */
  email: 'glorytunes.in@gmail.com' as string | null,
  /** Shown publicly, e.g. '+91 90000 00000' */
  phone: '+91 97901 83513' as string | null,
  /** Digits only, with country code, e.g. '919000000000' */
  whatsapp: '919790183513' as string | null,
  social: {
    Instagram: 'https://www.instagram.com/glorytunes_/' as string | null,
    Facebook: 'https://www.facebook.com/profile.php?id=61578199871868' as string | null,
  },
}

export const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Glory Tunes, I would like a custom song.')}`
  : null

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/creations', label: 'Our Creations' },
  { to: '/contact', label: 'Contact' },
]
