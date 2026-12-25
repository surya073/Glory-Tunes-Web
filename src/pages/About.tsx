import { steps } from '@/data/content'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { KaraokeScroll } from '@/components/ui/Karaoke'
import { PageHero } from '@/components/ui/PageHero'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'

const philosophy = [
  { title: 'Listen first', text: 'The best line in a song is usually something you said without noticing. We read every word you send before writing any of our own.' },
  { title: 'Specific beats perfect', text: 'A street name, a nickname, the tea you shared at midnight. Real details move people more than grand phrases.' },
  { title: 'Feeling leads the music', text: 'Tempo, key and instruments all follow one question: how should this person feel when it plays?' },
]

export default function About() {
  return (
    <>
      <PageHero lines={['We write songs', 'for one listener', 'at a time.']}>
        <p>Glory Tunes is a custom song studio. We take the emotions, memories and relationships you share with us and turn them into original music.</p>
      </PageHero>

      <section className="shell"><Reveal><Photo name="custom" alt="A musician playing acoustic guitar in dramatic light" eager className="aspect-4/3 rounded-card sm:aspect-21/9" focus="50% 60%" /></Reveal></section>

      <section className="section shell">
        <KaraokeScroll className="mx-auto max-w-4xl font-display text-2xl leading-snug font-medium sm:text-4xl lg:text-5xl lg:leading-[1.2]" text="Photographs show what a moment looked like. A song brings back how it felt. That is why we believe the people you love deserve music of their own." />
      </section>

      <section className="shell grid gap-5 lg:grid-cols-2">
        {[
          { title: 'Our vision', text: 'A world where every important moment has its own song, and where giving someone a song feels as natural as giving flowers.', image: 'couple', alt: 'A couple dancing on a beach at sunset' },
          { title: 'Our mission', text: 'To make original, heartfelt music available to anyone with a story, with a simple process and real care for every detail they trust us with.', image: 'family', alt: 'Parents laughing while hugging their child' },
        ].map((item, i) => (
          <Reveal key={item.title} index={i} className="relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-card border border-line p-7 sm:p-10">
            <Photo name={item.image} alt={item.alt} className="absolute inset-0" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-transparent" />
            <h2 className="relative text-3xl font-medium sm:text-4xl">{item.title}</h2>
            <p className="relative mt-3 max-w-md text-lg text-ivory/90">{item.text}</p>
          </Reveal>
        ))}
      </section>

      <section className="section shell grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <Reveal><h2 className="display-lg">What we believe about songwriting</h2></Reveal>
        <ul>
          {philosophy.map((item, i) => (
            <Reveal as="li" key={item.title} index={i} className="border-t border-line py-8">
              <h3 className="text-2xl font-medium text-champagne">{item.title}</h3>
              <p className="mt-2 max-w-xl text-lg text-muted">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="section bg-plum">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal><Photo name="studio" alt="Studio microphone in a dark recording room" className="aspect-4/3 rounded-card shadow-glow" /></Reveal>
          <div>
            <Reveal><h2 className="display-lg">How your story becomes music</h2></Reveal>
            <ol className="mt-8 space-y-5">
              {steps.map((step, i) => (
                <Reveal as="li" key={step.title} index={i} className="flex gap-5">
                  <span aria-hidden className="font-display text-2xl font-semibold text-orchid">{i + 1}</span>
                  <div><h3 className="text-xl font-medium">{step.title}</h3><p className="text-muted">{step.short}</p></div>
                </Reveal>
              ))}
            </ol>
            <ButtonLink to="/how-it-works" variant="outline" className="mt-9">See how it works</ButtonLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
