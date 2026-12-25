import { useEffect, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { requestUrl, services } from '@/data/services'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'

export default function Services() {
  const { hash, key } = useLocation()
  const [open, setOpen] = useState<string[]>([])
  const toggle = (id: string) => setOpen((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]))

  // A link to one service, such as /services#wedding, opens it on phones.
  useEffect(() => {
    if (hash) setOpen((ids) => [...new Set([...ids, hash.slice(1)])])
  }, [hash, key])

  return (
    <>
      <PageHero lines={['Whatever the day,', 'there is a song in it.']}>
        <p>Fourteen kinds of custom song, each one written from scratch around your story. Find your occasion below.</p>
      </PageHero>

      <nav aria-label="Song types" className="sticky top-18 z-30 border-y max-sm:hidden border-line/60 bg-ink/90 backdrop-blur-xl sm:top-20">
        <ul className="no-scrollbar shell flex gap-2 overflow-x-auto overflow-y-hidden py-3">
          {services.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="flex min-h-11 items-center rounded-full border border-line px-4 text-sm whitespace-nowrap transition-colors hover:border-orchid hover:bg-violet/40">{s.title.replace(/ Songs$/, '')}</a></li>
          ))}
        </ul>
      </nav>

      <div className="shell space-y-3 pb-14 sm:space-y-28 sm:py-28">
        {services.map((service, i) => (
          // The id sits on a still element: Reveal moves, which would throw off anchor scrolling.
          <article key={service.id} id={service.id} className="scroll-mt-22 max-sm:overflow-hidden max-sm:rounded-card max-sm:border max-sm:border-line max-sm:bg-plum sm:scroll-mt-40">
            {/* Phones get a compact list that opens on tap */}
            <h2 className="sm:hidden">
              <button type="button" onClick={() => toggle(service.id)} aria-expanded={open.includes(service.id)} aria-controls={`${service.id}-details`} className="flex w-full items-center gap-4 p-3 text-left active:bg-plum-2">
                <Photo name={`thumbs/${service.image}`} alt="" focus={service.focus} className="size-18 shrink-0 rounded-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg leading-snug font-medium">{service.title}</span>
                  <span className="mt-0.5 line-clamp-2 font-sans text-sm text-muted">{service.short}</span>
                </span>
                <ChevronDown size={20} aria-hidden className={`shrink-0 text-champagne transition-transform duration-300 ${open.includes(service.id) ? 'rotate-180' : ''}`} />
              </button>
            </h2>
            <div id={`${service.id}-details`} className={`max-sm:px-4 max-sm:pb-5 ${open.includes(service.id) ? '' : 'max-sm:hidden'}`}>
            <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Photo name={service.image} alt={service.alt} focus={service.focus} className={`group aspect-4/3 rounded-card max-sm:hidden ${i % 2 ? 'lg:order-last' : ''}`} imgClassName="transition-transform duration-700 group-hover:scale-105" />
              <div>
                <h2 className="font-display text-5xl font-medium tracking-tight max-sm:hidden">{service.title}</h2>
                <p className="text-ivory/85 sm:mt-4 sm:text-lg">{service.description}</p>
                <h3 className="mt-4 font-medium text-champagne sm:mt-6">Who it suits</h3>
                <p className="mt-1 text-muted">{service.suitableFor}</p>
                <h3 className="mt-5 font-medium text-champagne">Ways to use it</h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-muted marker:text-orchid">{service.useCases.map((u) => <li key={u}>{u}</li>)}</ul>
                <ButtonLink to={requestUrl(service)} className="mt-5 max-sm:w-full sm:mt-8">Create This Song <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></ButtonLink>
              </div>
            </Reveal>
            </div>
          </article>
        ))}
      </div>
      <CtaBand />
    </>
  )
}
