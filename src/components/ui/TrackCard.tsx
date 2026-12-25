import type { Track } from '@/data/tracks'
import { isDemoCatalogue } from '@/data/tracks'
import { PlayButton } from '@/player/PlayButton'
import { usePlayer } from '@/player/PlayerContext'
import { Photo } from './Photo'

export function Equalizer({ playing }: { playing: boolean }) {
  return (
    <span className="eq flex h-5 items-end gap-[3px]" data-playing={playing} aria-hidden>
      {[0, -0.5, -0.2, -0.7].map((delay) => <span key={delay} className="h-full w-[3px] rounded-full bg-champagne" style={{ animationDelay: `${delay}s` }} />)}
    </span>
  )
}

export function TrackCard({ track, className = '' }: { track: Track; className?: string }) {
  const player = usePlayer()
  const active = player.track?.id === track.id
  return (
    <div className={`group relative flex h-full flex-col overflow-hidden rounded-card border bg-plum transition-colors duration-300 ${active ? 'border-orchid' : 'border-line hover:border-orchid/60'} ${className}`}>
      <div className="relative">
        <Photo name={track.cover} alt={`Cover art for ${track.title}`} className="aspect-16/10 sm:aspect-square" imgClassName="transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-linear-to-t from-plum via-transparent to-transparent" />
        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
          {active ? <Equalizer playing={player.status === 'playing'} /> : <span />}
          {track.audio && <PlayButton track={track} />}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-3">
        <h3 className="text-xl font-medium">{track.title}</h3>
        <p className="mt-1 text-sm text-gold">{track.category} song, {track.style.toLowerCase()}</p>
        <p className="mt-3 text-sm text-muted">{track.description}</p>
        {!track.audio && <p className="mt-3 text-sm text-muted">Audio coming soon</p>}
        {isDemoCatalogue && track.audio && <p className="mt-auto pt-4 text-xs text-lilac">Demo entry with sample audio</p>}
      </div>
    </div>
  )
}
