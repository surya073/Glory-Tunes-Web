import { LoaderCircle, Pause, Play } from 'lucide-react'
import type { Track } from '@/data/tracks'
import { usePlayer } from './PlayerContext'

export function PlayButton({ track, size = 'md' }: { track: Track; size?: 'sm' | 'md' }) {
  const { track: current, status, toggle } = usePlayer()
  const active = current?.id === track.id
  const playing = active && status === 'playing'
  const Icon = active && status === 'loading' ? LoaderCircle : playing ? Pause : Play
  return (
    <button
      type="button" onClick={() => toggle(track)} aria-label={`${playing ? 'Pause' : 'Play'} ${track.title}`}
      className={`grid shrink-0 place-items-center rounded-full bg-champagne text-ink shadow-gold transition-transform hover:scale-108 active:scale-95 ${size === 'sm' ? 'size-11' : 'size-14'}`}
    >
      <Icon size={size === 'sm' ? 18 : 22} fill={Icon === LoaderCircle ? 'none' : 'currentColor'} className={Icon === LoaderCircle ? 'animate-spin' : Icon === Play ? 'translate-x-px' : ''} />
    </button>
  )
}
