import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

/** Phones get a shorter slide that starts before the content is on screen, so fast scrolling never waits for it. */
const phone = typeof window !== 'undefined' && window.matchMedia('(max-width: 47.99rem)').matches

const tags = { div: motion.div, li: motion.li, article: motion.article }

/** Fades content up as it scrolls into view. Use `index` to stagger siblings. */
export function Reveal({ children, className, index = 0, as = 'div', id }: { children: ReactNode; className?: string; index?: number; as?: keyof typeof tags; id?: string }) {
  const Tag = tags[as]
  return (
    <Tag
      id={id} className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: phone ? '0px 0px 80px' : '0px 0px -60px' }} transition={{ duration: phone ? 0.35 : 0.65, delay: phone ? 0 : index * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  )
}
