import { ArrowRight } from 'lucide-react'
import { ButtonLink } from './Button'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import { FloatingNotes } from './Ribbon'

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden py-28 sm:py-40">
      <Photo name="cta" alt="" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink via-ink/65 to-ink" />
      <FloatingNotes />
      <Reveal className="shell flex flex-col items-center text-center">
        <h2 className="display-lg max-w-3xl">Make Your Memories Unforgettable.</h2>
        <p className="mt-5 max-w-lg text-lg text-ivory/85">Let's turn your story into a song that lasts forever.</p>
        <ButtonLink to="/create" className="mt-9">Create Your Custom Song <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></ButtonLink>
      </Reveal>
    </section>
  )
}
