import { reasons } from '@/data/content'
import { hasAudio, tracks } from '@/data/tracks'
import { Hero } from '@/components/home/Hero'
import { Process } from '@/components/home/Process'
import { ServicesBento } from '@/components/home/ServicesBento'
import { Testimonials } from '@/components/home/Testimonials'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { KaraokeScroll } from '@/components/ui/Karaoke'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'
import { TrackCard } from '@/components/ui/TrackCard'

function AboutIntro() {
  return (
    <section className="section">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative pr-10 pb-14 sm:pr-24">
          <Photo name="piano" alt="Hands playing a grand piano under stage light" className="aspect-4/5 rounded-card" />
          <Photo name="writing" alt="Someone writing lyrics in a notebook with a guitar on their lap" className="absolute right-0 bottom-0 aspect-4/3 w-3/5 rounded-card border-4 border-ink shadow-glow" />
        </Reveal>
        <div>
          <Reveal><h2 className="display-lg">Every Story Deserves Its Own Song.</h2></Reveal>
          <KaraokeScroll className="mt-7 font-display text-xl leading-relaxed sm:text-2xl" text="You bring the memories: how you met, what they always say, the day you will never forget. We turn them into lyrics, a melody and a finished song with your story at its heart." />
          <Reveal>
            <p className="mt-6 text-lg text-muted">Glory Tunes creates fully customized songs for birthdays, weddings, anniversaries, proposals and all the moments that do not have a name.</p>
            <ButtonLink to="/about" variant="outline" className="mt-8">More about us</ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function FeaturedCreations() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="display-lg">{hasAudio ? 'Press play' : 'Our creations'}</h2>
            <p className="mt-4 max-w-md text-lg text-muted">{hasAudio ? 'Put your headphones on and hear what a story can sound like.' : 'A first look at our collection. The songs themselves are on their way.'}</p>
          </div>
          <ButtonLink to="/creations" variant="outline" className="shrink-0">All creations</ButtonLink>
        </Reveal>
        <ul className="no-scrollbar -mx-5 mt-7 flex snap-x sm:mt-12 snap-mandatory scroll-px-5 gap-5 overflow-x-auto overflow-y-hidden px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8">
          {tracks.map((track, i) => <Reveal as="li" key={track.id} index={Math.min(i, 3)} className="w-72 shrink-0 snap-start"><TrackCard track={track} /></Reveal>)}
        </ul>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="section relative overflow-hidden">
      <div className="aurora" />
      <div className="shell relative grid gap-8 sm:gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="display-lg">Why choose Glory Tunes?</h2>
          <p className="mt-5 text-lg text-muted">Because a playlist can set the mood, but only your own song can tell your story.</p>
        </Reveal>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} index={i % 2} className="border-t border-line py-5 max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-4 sm:py-8">
              <Icon size={30} strokeWidth={1.5} className="row-span-2 mt-0.5 text-champagne" aria-hidden />
              <h3 className="text-xl font-medium sm:mt-5">{title}</h3>
              <p className="mt-1 text-muted sm:mt-2">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  return <><Hero /><AboutIntro /><ServicesBento /><Process /><FeaturedCreations /><WhyUs /><Testimonials /><CtaBand /></>
}
