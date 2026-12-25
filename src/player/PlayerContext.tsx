import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { tracks, type Track } from '@/data/tracks'

type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

interface PlayerValue {
  track: Track | null
  status: Status
  volume: number
  toggle: (track: Track) => void
  skip: (direction: 1 | -1) => void
  seek: (seconds: number) => void
  setVolume: (volume: number) => void
  close: () => void
}

const PlayerContext = createContext<PlayerValue | null>(null)
/** Separate from PlayerContext so only the seek bar re-renders as time passes. */
const TimeContext = createContext({ time: 0, duration: 0 })

const playable = tracks.filter((t) => t.audio)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [track, setTrack] = useState<Track | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [volume, setVolume] = useState(0.8)
  const [clock, setClock] = useState({ time: 0, duration: 0 })

  useEffect(() => {
    if (audio.current) audio.current.volume = volume
  }, [volume])

  const play = useCallback(() => {
    audio.current?.play().catch((error: DOMException) => {
      // AbortError only means another track was chosen before this one loaded.
      if (error.name !== 'AbortError') setStatus(error.name === 'NotAllowedError' ? 'paused' : 'error')
    })
  }, [])

  const load = useCallback((next: Track) => {
    const el = audio.current
    if (!el || !next.audio) return
    setTrack(next)
    setStatus('loading')
    setClock({ time: 0, duration: 0 })
    el.src = next.audio
    play()
  }, [play])

  const toggle = useCallback((next: Track) => {
    if (track?.id !== next.id || status === 'error') load(next)
    else if (audio.current?.paused) play()
    else audio.current?.pause()
  }, [track, status, load, play])

  const skip = useCallback((direction: 1 | -1) => {
    const index = playable.findIndex((t) => t.id === track?.id)
    load(playable[(index + direction + playable.length) % playable.length])
  }, [track, load])

  const seek = useCallback((seconds: number) => {
    if (audio.current) audio.current.currentTime = seconds
    setClock((c) => ({ ...c, time: seconds }))
  }, [])

  const close = useCallback(() => {
    audio.current?.pause()
    audio.current?.removeAttribute('src')
    setTrack(null)
    setStatus('idle')
  }, [])

  const value = useMemo(
    () => ({ track, status, volume, toggle, skip, seek, setVolume, close }),
    [track, status, volume, toggle, skip, seek, close],
  )

  const sync = () => {
    const el = audio.current
    if (el) setClock({ time: el.currentTime, duration: Number.isFinite(el.duration) ? el.duration : 0 })
  }

  return (
    <PlayerContext value={value}>
      <TimeContext value={clock}>
        {children}
        <audio
          ref={audio}
          preload="none"
          onPlaying={() => setStatus('playing')}
          onWaiting={() => setStatus('loading')}
          onPause={() => setStatus((s) => (s === 'idle' ? s : 'paused'))}
          onEnded={() => seek(0)}
          onError={() => audio.current?.hasAttribute('src') && setStatus('error')}
          onTimeUpdate={sync}
          onLoadedMetadata={sync}
        />
      </TimeContext>
    </PlayerContext>
  )
}

export function usePlayer() {
  const value = useContext(PlayerContext)
  if (!value) throw new Error('usePlayer must be used inside PlayerProvider')
  return value
}

export const usePlayerTime = () => useContext(TimeContext)
