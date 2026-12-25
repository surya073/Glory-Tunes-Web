import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'

const control = 'w-full rounded-xl border bg-ink/60 px-4 py-3 text-base text-ivory placeholder:text-muted/80 transition-colors focus:border-orchid focus:outline-none focus:ring-2 focus:ring-orchid/40'

function ErrorText({ id, children }: { id: string; children?: string }) {
  return children ? <p id={id} className="mt-2 text-sm text-[#ffb3a7]">{children}</p> : null
}

interface Shared { label: string; name: string; error?: string; optional?: boolean; hint?: string }

type FieldProps = Shared & { onValue: (value: string) => void } & (
  | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
  | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
)

export function Field({ label, name, error, optional, hint, onValue, className = '', ...rest }: FieldProps) {
  const described = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined
  const shared = {
    id: name, name, 'aria-invalid': Boolean(error), 'aria-describedby': described, 'aria-required': !optional,
    className: `${control} ${error ? 'border-[#ff8f7d]' : 'border-line'}`,
  }
  let input: ReactNode
  if (rest.multiline) {
    const { multiline: _, ...props } = rest
    input = <textarea rows={4} maxLength={5000} {...props} {...shared} onChange={(e) => onValue(e.target.value)} />
  } else {
    const { multiline: _, ...props } = rest
    input = <input maxLength={200} {...props} {...shared} onChange={(e) => onValue(e.target.value)} />
  }
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block font-display font-medium">{label}{optional && <span className="font-sans text-sm font-normal text-muted"> (optional)</span>}</label>
      {hint && <p id={`${name}-hint`} className="-mt-1 mb-2 text-sm text-muted">{hint}</p>}
      {input}
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </div>
  )
}

/** Single choice shown as pills. Real radio inputs, so it works with a keyboard. */
export function ChoiceField({ label, name, options, value, error, onValue, className = '' }: Shared & { options: readonly string[]; value: string; onValue: (value: string) => void; className?: string }) {
  return (
    <fieldset className={className} aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-3 font-display font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label key={option} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line bg-ink/60 px-4 py-2 select-none active:scale-95 text-[0.95rem] transition-colors hover:border-orchid has-checked:border-orchid has-checked:bg-violet has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-champagne">
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onValue(option)} className="sr-only" aria-invalid={Boolean(error)} />
            {option}
          </label>
        ))}
      </div>
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </fieldset>
  )
}

/** Hidden from people; bots that fill it in are ignored by the server. */
export function Honeypot({ value, onValue }: { value: string; onValue: (value: string) => void }) {
  return (
    <div className="absolute -left-[9999px]" aria-hidden>
      <label>Website <input name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onValue(e.target.value)} /></label>
    </div>
  )
}

export function FormAlert({ children }: { children: ReactNode }) {
  return <div role="alert" className="rounded-xl border border-[#ff8f7d]/60 bg-[#ff8f7d]/10 p-4 text-[#ffd2ca]">{children}</div>
}
