import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { site } from '@/config/site'
import { songForYour } from '@/data/content'

/** Scroll distance and time that must pass before the words change, so they stay readable. */
const DISTANCE = 320
const PAUSE = 1100

function shuffle<T>(items: T[]): T[] {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

/** The brand name at the top of a page; while scrolling, who the song could be for. */
export function BrandText() {
  const [phrase, setPhrase] = useState<string | null>(null)

  useEffect(() => {
    let queue: string[] = []
    let showing: string | null = null
    let lastY = window.scrollY
    let lastTime = 0
    const show = (next: string | null) => {
      showing = next
      lastY = window.scrollY
      lastTime = performance.now()
      setPhrase(next)
    }
    const onScroll = () => {
      if (window.scrollY < 60) {
        if (showing) show(null)
        lastY = window.scrollY
        lastTime = 0
      } else if (Math.abs(window.scrollY - lastY) > (showing ? DISTANCE : 60) && performance.now() - lastTime > PAUSE) {
        if (!queue.length) queue = shuffle(songForYour.filter((p) => p !== showing))
        show(queue.pop()!)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <span className="relative block h-11 w-40 min-w-0 font-display whitespace-nowrap">
      <AnimatePresence initial={false}>
        <motion.span
          key={phrase ?? 'brand'} className="absolute inset-0 flex flex-col justify-center"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}
        >
          {phrase ? (
            <>
              <span className="text-[0.65rem] leading-tight text-muted">A song for your</span>
              <span className="text-[1.05rem] leading-tight font-semibold tracking-tight text-champagne">{phrase}</span>
            </>
          ) : <span className="text-xl font-semibold tracking-tight">{site.name}</span>}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
