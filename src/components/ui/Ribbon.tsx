import { useId } from 'react'
import { Music, Music2, Music4 } from 'lucide-react'

const loop = 'M300 130C360 50 420 20 480 20C550 20 590 70 590 130C590 190 550 240 480 240C420 240 360 210 300 130C240 50 180 20 120 20C50 20 10 70 10 130C10 190 50 240 120 240C180 240 240 210 300 130Z'

/** Scales a strand around the crossing point. */
const squash = (x: number, y: number) => `translate(300 130) scale(${x} ${y}) translate(-300 -130)`

/** The infinity ribbon from the logo, with light travelling along it. */
export function Ribbon({ className = '' }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="-20 -10 640 280" fill="none" aria-hidden className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="600" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="#741ad2" /><stop offset=".5" stopColor="#c64ff7" /><stop offset="1" stopColor="#4a12a8" />
        </linearGradient>
      </defs>
      {/* Three strands that meet at the crossing, as in the logo */}
      <path d={loop} stroke={`url(#${id})`} strokeWidth="17" opacity=".85" />
      <path d={loop} stroke={`url(#${id})`} strokeWidth="7" opacity=".6" transform={squash(0.94, 0.74)} />
      <path d={loop} stroke="#c64ff7" strokeWidth="1.5" opacity=".7" transform={squash(0.89, 0.58)} />
      <path d={loop} stroke="#cfa573" strokeWidth="1.5" transform={squash(1.04, 1.12)} />
      <path d={loop} pathLength={1} stroke="#ffe5a5" strokeWidth="3" strokeLinecap="round" className="ribbon-light" />
    </svg>
  )
}

const notes = [
  { Icon: Music, style: { left: '6%', top: '22%' }, size: 26 },
  { Icon: Music2, style: { left: '47%', top: '14%', animationDelay: '-3s' }, size: 20 },
  { Icon: Music4, style: { right: '7%', top: '30%', animationDelay: '-5s' }, size: 34 },
  { Icon: Music2, style: { right: '26%', bottom: '16%', animationDelay: '-7s' }, size: 24 },
]

export function FloatingNotes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden max-sm:hidden">
      {notes.map(({ Icon, style, size }, i) => <Icon key={i} size={size} strokeWidth={1.5} style={style} className={`float-note absolute ${i % 2 ? 'text-gold/60' : 'text-orchid/60'}`} />)}
    </div>
  )
}
