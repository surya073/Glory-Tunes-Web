import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base = 'group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center font-display font-medium transition duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'
const variants = {
  gold: 'bg-linear-to-r from-gold via-champagne to-gold bg-[length:200%_100%] text-ink shadow-gold hover:bg-[position:100%_0] hover:-translate-y-0.5',
  outline: 'border border-white/25 bg-white/5 text-ivory hover:border-orchid hover:bg-violet/30 hover:-translate-y-0.5',
}
type Variant = keyof typeof variants

export function ButtonLink({ to, variant = 'gold', className = '', children }: { to: string; variant?: Variant; className?: string; children: ReactNode }) {
  const styles = `${base} ${variants[variant]} ${className}`
  return to.startsWith('http')
    ? <a href={to} target="_blank" rel="noreferrer" className={styles}>{children}</a>
    : <Link to={to} className={styles}>{children}</Link>
}

export function Button({ variant = 'gold', className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props} />
}
