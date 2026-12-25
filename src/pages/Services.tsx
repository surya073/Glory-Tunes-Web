import { ArrowRight } from 'lucide-react'
import { requestUrl, services } from '@/data/services'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'

export default function Services() {
  return (
    <>
      <PageHero lines={['Whatever the day,', 'there is a song in it.']}>
        <p>Fourteen kinds of custom song, each one written from scratch around your story. Find your occasion below.</p>
      </PageHero>

      <nav aria-label="Song types" className="sticky top-18 z-30 border-y border-line/60 bg-ink/90 backdrop-blur-xl sm:top-20">
        <ul className="no-scrollbar shell flex gap-2 overflow-x-auto py-3">
          {services.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="flex min-h-11 items-center rounded-full border border-line px-4 text-sm whitespace-nowrap transition-colors hover:border-orchid hover:bg-violet/40">{s.title.replace(/ Songs$/, '')}</a></li>
          ))}
        </ul>
      </nav>

      <div className="shell space-y-20 py-20 sm:space-y-28 sm:py-28">
        {services.map((service, i) => (
          // The id sits on a still element: Reveal moves, which would throw off anchor scrolling.
          <article key={service.id} id={service.id} className="scroll-mt-40">
            <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Photo name={service.image} alt={service.alt} focus={service.focus} className={`group aspect-4/3 rounded-card ${i % 2 ? 'lg:order-last' : ''}`} imgClassName="transition-transform duration-700 group-hover:scale-105" />
              <div>
                <h2 className="font-display text-3xl font-medium tracking-tight sm:text-5xl">{service.title}</h2>
                <p className="mt-4 text-lg text-ivory/85">{service.description}</p>
                <h3 className="mt-6 font-medium text-champagne">Who it suits</h3>
                <p className="mt-1 text-muted">{service.suitableFor}</p>
                <h3 className="mt-5 font-medium text-champagne">Ways to use it</h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-muted marker:text-orchid">{service.useCases.map((u) => <li key={u}>{u}</li>)}</ul>
                <ButtonLink to={requestUrl(service)} className="mt-8">Create This Song <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></ButtonLink>
              </div>
            </Reveal>
          </article>
        ))}
      </div>
      <CtaBand />
    </>
  )
}
