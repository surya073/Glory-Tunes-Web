import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

/** Headline whose lines are sung in one after another. The last line lands in gold. */
export function KaraokeLines({ lines, delay = 0.3 }: { lines: string[]; delay?: number }) {
  return lines.map((line, i) => (
    <span key={line} className="block">
      <span className={`karaoke pb-[0.12em] ${i === lines.length - 1 ? 'karaoke-gold' : ''}`} style={{ animationDelay: `${delay + i * 0.95}s` }}>{line}</span>{' '}
    </span>
  ))
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.55, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

/** Paragraph that lights up word by word as the reader scrolls. */
export function KaraokeScroll({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>)}
    </p>
  )
}
