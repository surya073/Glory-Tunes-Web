import type { ReactNode } from 'react'
import { KaraokeLines } from './Karaoke'
import { Ribbon } from './Ribbon'

/** Opening banner shared by the inner pages. */
export function PageHero({ lines, children }: { lines: string[]; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-10 sm:pt-48 sm:pb-24">
      <div className="aurora" />
      <Ribbon className="absolute top-24 -right-40 w-[34rem] opacity-40 sm:-right-24 sm:w-[46rem] lg:opacity-70" />
      <div className="shell relative">
        <h1 className="max-w-3xl font-display text-[2.6rem] leading-[1.05] font-medium tracking-[-0.03em] sm:text-6xl lg:text-7xl"><KaraokeLines lines={lines} delay={0.15} /></h1>
        <div className="mt-4 max-w-xl sm:mt-6 text-lg text-muted">{children}</div>
      </div>
    </section>
  )
}
