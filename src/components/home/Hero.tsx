import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { hasAudio, tracks } from '@/data/tracks'
import { ButtonLink } from '@/components/ui/Button'
import { KaraokeLines } from '@/components/ui/Karaoke'
import { FloatingNotes, Ribbon } from '@/components/ui/Ribbon'
import { Equalizer } from '@/components/ui/TrackCard'
import { PlayButton } from '@/player/PlayButton'
import { usePlayer } from '@/player/PlayerContext'

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay } })

export function Hero() {
  const player = usePlayer()
  const sample = tracks.find((t) => t.audio) ?? tracks[0]
  const playing = player.track?.id === sample.id && player.status === 'playing'
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      {/* Mirrored so the microphone sits on the right, clear of the headline */}
      <motion.img
        src="/images/hero.webp" alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover object-[42%_50%]"
        initial={{ scale: 1.12, scaleX: -1.12 }} animate={{ scale: 1, scaleX: -1 }} transition={{ duration: 2.4, ease: [0.2, 0.7, 0.2, 1] }}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 to-ink/20 sm:via-ink/25" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/65 to-transparent max-lg:hidden" />
      <Ribbon className="absolute top-[11%] -right-28 -z-10 w-[30rem] opacity-75 mix-blend-screen sm:-right-16 sm:w-[36rem] lg:top-[11%] lg:-right-20 lg:w-[44rem] lg:opacity-90 short:opacity-30!" />
      <FloatingNotes />

      <div className="shell flex flex-col gap-10 pt-32 pb-[calc(var(--tabbar,0px)+2.5rem)] short:gap-6 short:pt-24 sm:pb-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h1 className="font-display text-[clamp(2.6rem,min(8.2vw,11svh),6.25rem)] leading-[1] font-medium tracking-[-0.035em]">
            <KaraokeLines lines={['Your Story.', 'Your Emotions.', 'Your Song.']} />
          </h1>
          <motion.p {...rise(0.5)} className="mt-5 max-w-xl text-lg text-ivory/90 sm:text-xl short:mt-3 short:text-base">
            Turn your special moments, beautiful memories, and heartfelt emotions into original songs created just for you.
          </motion.p>
          <motion.div {...rise(0.7)} className="mt-8 flex flex-col gap-3 short:mt-5 sm:flex-row">
            <ButtonLink to="/create">Create Your Custom Song <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></ButtonLink>
            <ButtonLink to="/creations" variant="outline">Explore Our Creations</ButtonLink>
          </motion.div>
        </div>
        {hasAudio && <motion.div {...rise(0.9)} className="glass flex w-full items-center gap-4 rounded-card p-4 sm:w-auto sm:min-w-72">
          <PlayButton track={sample} />
          <div className="flex-1">
            <p className="font-display font-medium">Hear a sample</p>
            <p className="text-sm text-muted">{sample.category} song, {sample.style.toLowerCase()}</p>
          </div>
          <Equalizer playing={playing} />
        </motion.div>}
      </div>
    </section>
  )
}
