import { site } from '@/config/site'
import { services } from './services'

interface PageSeo { title: string; description: string; name: string }

/** Search result title and description for every page. Each must be unique. */
export const pages: Record<string, PageSeo> = {
  '/': { name: 'Home', title: 'Custom Songs for Birthdays, Weddings & Love | Glory Tunes', description: 'Turn your memories into an original song. Personalized songs for birthdays, weddings, anniversaries and proposals, in Tamil, English and more.' },
  '/about': { name: 'About Us', title: 'About Us: Songs Written Around Your Story | Glory Tunes', description: 'Glory Tunes is a custom song studio that turns your emotions, memories and relationships into original music. Read our vision, mission and how we write.' },
  '/services': { name: 'Our Services', title: 'Personalized Songs for Every Occasion | Glory Tunes', description: 'Birthday, wedding, anniversary, love, proposal, friendship, family, baby shower, graduation and tribute songs, each written from scratch around your story.' },
  '/how-it-works': { name: 'How It Works', title: 'How to Order a Custom Song in 4 Steps | Glory Tunes', description: 'Share your story, choose a style, let us create the song, then receive it. See how a personalized song is made, from your first message to the final track.' },
  '/creations': { name: 'Our Creations', title: 'Custom Song Creations by Occasion | Glory Tunes', description: 'Browse Glory Tunes creations by occasion, from love and wedding songs to birthday, anniversary and friendship songs, and imagine your own.' },
  '/contact': { name: 'Contact', title: 'Contact Glory Tunes | Custom Song Enquiries', description: 'Ask about a personalized song by WhatsApp, phone, email or our contact form. Tell us the occasion and we will help you get started.' },
  '/create': { name: 'Create Your Song', title: 'Create Your Custom Song: Request Form | Glory Tunes', description: 'Request your own song in five short steps. Tell us who it is for, choose the language, genre and mood, and share the memories to include.' },
}

export const notFound: PageSeo = { name: 'Page not found', title: 'Page not found | Glory Tunes', description: 'This page does not exist.' }

export const getSeo = (path: string) => pages[path] ?? notFound

/** The server swaps this for the real address, so the site can move domains freely. */
export const SITE_URL = '%SITE_URL%'

/** schema.org data. Only states facts shown on the site: no ratings, prices or address. */
export function structuredData(path: string): object[] {
  const business = `${SITE_URL}/#business`
  const page = pages[path]
  if (!page) return []
  const data: object[] = [
    {
      '@type': 'Organization', '@id': business, name: site.name, url: `${SITE_URL}/`, description: site.description,
      logo: `${SITE_URL}/images/logo.webp`, image: `${SITE_URL}/images/share.jpg`,
      ...(site.email && { email: site.email }),
      ...(site.phone && { telephone: site.phone }),
      sameAs: Object.values(site.social).filter(Boolean),
    },
  ]
  if (path === '/') data.push({ '@type': 'WebSite', name: site.name, url: `${SITE_URL}/`, publisher: { '@id': business } })
  else {
    data.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.name, item: `${SITE_URL}${path}` },
      ],
    })
  }
  if (path === '/services') {
    data.push({
      '@type': 'ItemList',
      itemListElement: services.map((s, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'Service', name: s.title, serviceType: 'Custom song', description: s.description, url: `${SITE_URL}/services#${s.id}`, provider: { '@id': business } },
      })),
    })
  }
  return data
}
