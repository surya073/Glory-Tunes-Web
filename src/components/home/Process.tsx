import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { steps } from '@/data/content'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

/** Four steps riding a sound wave that draws itself on scroll. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.65'] })
  return (
    <section className="section relative overflow-hidden bg-plum">
      <div className="shell">
        <Reveal><h2 className="display-lg max-w-2xl">From your memory to their headphones</h2></Reveal>
        <ol ref={ref} className="relative mt-9 grid gap-7 pl-16 sm:mt-14 sm:gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8 lg:pl-0">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" fill="none" aria-hidden className="absolute inset-x-0 top-0 hidden h-30 w-full lg:block">
            <path d="M0 60C42 0 83 0 125 60S208 120 250 60S333 0 375 60S458 120 500 60S583 0 625 60S708 120 750 60S833 0 875 60S958 120 1000 60" stroke="#37254f" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <motion.path style={{ pathLength: scrollYProgress }} d="M0 60C42 0 83 0 125 60S208 120 250 60S333 0 375 60S458 120 500 60S583 0 625 60S708 120 750 60S833 0 875 60S958 120 1000 60" stroke="#c64ff7" strokeWidth="3" />
          </svg>
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.4rem] w-0.5 bg-line lg:hidden"><motion.span style={{ scaleY: scrollYProgress }} className="block h-full origin-top bg-linear-to-b from-orchid to-champagne" /></span>
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} index={i} className="relative lg:pt-8 lg:text-center">
              <span aria-hidden className="grid size-12 place-items-center rounded-full border-2 border-champagne bg-violet font-display text-lg font-semibold shadow-glow max-lg:absolute max-lg:-left-16 lg:mx-auto lg:size-14">{i + 1}</span>
              <h3 className="text-2xl font-medium lg:mt-14">{step.title}</h3>
              <p className="mt-2 text-muted lg:px-2">{step.short}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-9 sm:mt-14 lg:text-center"><ButtonLink to="/how-it-works" variant="outline">See the full journey</ButtonLink></Reveal>
      </div>
    </section>
  )
}
