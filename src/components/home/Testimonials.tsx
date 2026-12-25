import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { testimonials } from '@/data/content'
import { Ribbon } from '@/components/ui/Ribbon'

const arrow = 'grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-orchid hover:bg-violet/40'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const go = (step: number) => setIndex((i) => (i + step + testimonials.length) % testimonials.length)
  const current = testimonials[index]
  return (
    <section className="section relative overflow-hidden bg-plum" aria-roledescription="carousel" aria-label="Customer reviews">
      <Ribbon className="absolute top-1/2 left-1/2 w-[70rem] max-w-none -translate-1/2 opacity-15" />
      <div className="shell relative">
        <div className="flex items-end justify-between gap-6">
          <h2 className="display-lg">What our customers say</h2>
          <div className="flex shrink-0 gap-2">
            <button type="button" className={arrow} onClick={() => go(-1)} aria-label="Previous review"><ArrowLeft size={20} /></button>
            <button type="button" className={arrow} onClick={() => go(1)} aria-label="Next review"><ArrowRight size={20} /></button>
          </div>
        </div>
        <div className="mt-8 min-h-64 sm:mt-12 sm:min-h-72" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={index} drag="x" dragSnapToOrigin dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
              onDragEnd={(_, { offset }) => { if (Math.abs(offset.x) > 60) go(offset.x < 0 ? 1 : -1) }}
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
              {current.placeholder && <p className="mb-5 inline-block rounded-full border border-dashed border-gold px-4 py-1.5 text-sm text-champagne">Placeholder, not a real review</p>}
              <blockquote className="max-w-4xl font-display text-2xl leading-snug sm:text-4xl">{current.quote}</blockquote>
              <figcaption className="mt-7 text-muted"><span className="text-ivory">{current.name}</span>, {current.occasion}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
