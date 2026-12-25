import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { hasAudio, isDemoCatalogue, trackCategories, tracks, type TrackCategory } from '@/data/tracks'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { TrackCard } from '@/components/ui/TrackCard'

const filters = ['All', ...trackCategories] as const

export default function Creations() {
  const [filter, setFilter] = useState<'All' | TrackCategory>('All')
  const visible = tracks.filter((t) => filter === 'All' || t.category === filter)
  return (
    <>
      <PageHero lines={hasAudio ? ['Close your eyes.', 'Press play.'] : ['Our first songs', 'are on their way.']}>
        <p>Browse by occasion and imagine your own names in the chorus.</p>
        {isDemoCatalogue && hasAudio && <p className="mt-4 text-base text-champagne">Our catalogue is on its way. For now, every entry plays the same sample song.</p>}
      </PageHero>
      <section className="shell min-h-[40rem] pb-24" aria-label="Song gallery">
        <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto overflow-y-hidden px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`min-h-11 shrink-0 rounded-full border px-5 transition-colors ${filter === f ? 'border-orchid bg-violet' : 'border-line hover:border-orchid'}`}>{f}</button>
          ))}
        </div>
        {visible.length > 0 ? (
          <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((track) => (
                <motion.li key={track.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}><TrackCard track={track} /></motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="mt-10 rounded-card border border-dashed border-line px-6 py-20 text-center">
            <h2 className="text-3xl font-medium">Nothing here yet</h2>
            <p className="mx-auto mt-3 max-w-sm text-muted">We have not added a song to this category. Yours could be the first.</p>
            <ButtonLink to="/create" className="mt-8">Create Your Song</ButtonLink>
          </div>
        )}
      </section>
      <CtaBand />
    </>
  )
}
