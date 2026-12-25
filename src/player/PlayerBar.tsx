import type { CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SkipBack, SkipForward, Volume2, VolumeX, X } from 'lucide-react'
import { isDemoCatalogue } from '@/data/tracks'
import { Photo } from '@/components/ui/Photo'
import { PlayButton } from './PlayButton'
import { usePlayer, usePlayerTime } from './PlayerContext'

const format = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const fill = (ratio: number) => ({ '--fill': `${ratio * 100}%` }) as CSSProperties

function SeekBar() {
  const { seek } = usePlayer()
  const { time, duration } = usePlayerTime()
  return (
    <div className="flex items-center gap-3 text-xs text-muted tabular-nums">
      <span className="w-9 text-right">{format(time)}</span>
      <input
        type="range" className="slider min-w-0 flex-1" aria-label="Seek" aria-valuetext={`${format(time)} of ${format(duration)}`}
        min={0} max={duration || 1} step={1} value={Math.min(time, duration || 1)} disabled={!duration}
        style={fill(duration ? time / duration : 0)} onChange={(e) => seek(Number(e.target.value))}
      />
      <span className="w-9">{duration ? format(duration) : '-:--'}</span>
    </div>
  )
}

const iconButton = 'grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-ivory'

export function PlayerBar() {
  const { track, status, volume, skip, setVolume, close } = usePlayer()
  return (
    <AnimatePresence>
      {track && (
        <motion.section
          aria-label="Music player" className="fixed inset-x-0 bottom-[var(--tabbar,0px)] z-30 p-2 max-md:portrait:pb-5 sm:p-4"
          initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}
        >
          <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-x-3 rounded-2xl border border-white/10 bg-plum/95 p-3 shadow-glow backdrop-blur-xl md:grid-cols-[15rem_1fr_auto] md:gap-x-6">
            <div className="flex min-w-0 items-center gap-3">
              <Photo name={track.cover} alt="" className="size-12 shrink-0 rounded-lg max-[359px]:hidden" />
              <div className="min-w-0">
                <p className="truncate font-display font-medium">{track.title}</p>
                <p className="truncate text-xs text-muted" role="status">
                  {status === 'error' ? 'This song could not be played.' : `${track.category} song${isDemoCatalogue ? ', sample audio' : ''}`}
                </p>
              </div>
            </div>
            <div className="order-last col-span-2 md:order-none md:col-span-1"><SeekBar /></div>
            <div className="flex items-center">
              <button type="button" className={`${iconButton} max-sm:hidden`} onClick={() => skip(-1)} aria-label="Previous song"><SkipBack size={18} /></button>
              <PlayButton track={track} size="sm" />
              <button type="button" className={iconButton} onClick={() => skip(1)} aria-label="Next song"><SkipForward size={18} /></button>
              <div className="ml-2 hidden items-center gap-1 lg:flex">
                <button type="button" className={iconButton} onClick={() => setVolume(volume ? 0 : 0.8)} aria-label={volume ? 'Mute' : 'Unmute'}>
                  {volume ? <Volume2 size={18} /> : <VolumeX size={18} />}
                </button>
                <input type="range" className="slider w-20" aria-label="Volume" min={0} max={1} step={0.05} value={volume} style={fill(volume)} onChange={(e) => setVolume(Number(e.target.value))} />
              </div>
              <button type="button" className={iconButton} onClick={close} aria-label="Close player"><X size={18} /></button>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
