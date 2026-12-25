import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, CircleCheck, LoaderCircle, Pencil } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { emptyRequest, fieldLabels, formSteps, genres, languages, moods, occasions, songForOptions, type SongField, type SongRequest } from '@/data/songForm'
import { sendInquiry } from '@/lib/inquiry'
import { validateSong, type Errors } from '@/lib/validation'
import { Button, ButtonLink } from '@/components/ui/Button'
import { ChoiceField, Field, FormAlert, Honeypot } from '@/components/ui/Field'
import { Ribbon } from '@/components/ui/Ribbon'

const DRAFT_KEY = 'glory-tunes-draft'
const REVIEW = formSteps.length
const stepTitles = [...formSteps.map((s) => s.title), 'Review']

/** Restores this tab's draft, then applies an occasion chosen on another page. */
function initialRequest(params: URLSearchParams): SongRequest {
  let draft: Partial<SongRequest> = {}
  try { draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}') } catch { /* storage blocked or corrupt */ }
  const request = { ...emptyRequest, ...draft }
  const occasion = occasions.find((o) => o === params.get('occasion'))
  return occasion ? { ...request, occasion, otherOccasion: params.get('details')?.slice(0, 200) ?? '' } : request
}

function Progress({ step, onSelect }: { step: number; onSelect: (step: number) => void }) {
  return (
    <div>
      <p className="mb-3 font-display text-lg sm:hidden">Step {step + 1} of {stepTitles.length}: <span className="text-champagne">{stepTitles[step]}</span></p>
      <div className="h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-label="Form progress" aria-valuemin={1} aria-valuemax={stepTitles.length} aria-valuenow={step + 1}>
        <motion.div className="h-full origin-left rounded-full bg-linear-to-r from-violet via-orchid to-champagne" initial={false} animate={{ scaleX: (step + 1) / stepTitles.length }} transition={{ duration: 0.5 }} />
      </div>
      <ol className="mt-4 hidden justify-between gap-2 sm:flex">
        {stepTitles.map((title, i) => (
          <li key={title} aria-current={i === step ? 'step' : undefined}>
            <button type="button" disabled={i >= step} onClick={() => onSelect(i)} className={`flex min-h-11 items-center gap-1.5 text-sm ${i === step ? 'text-champagne' : i < step ? 'text-ivory hover:text-champagne' : 'cursor-default text-muted'}`}>
              {i < step && <Check size={15} aria-label="Completed:" />}{title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Summary({ data, onEdit }: { data: SongRequest; onEdit: (step: number) => void }) {
  return (
    <div className="space-y-5">
      {formSteps.map((step, i) => (
        <section key={step.title} className="rounded-xl border border-line bg-ink/50 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-medium">{step.title}</h3>
            <button type="button" onClick={() => onEdit(i)} aria-label={`Edit ${step.title.toLowerCase()}`} className="inline-flex min-h-11 items-center gap-2 px-2 text-champagne hover:underline"><Pencil size={15} /> Edit</button>
          </div>
          <dl className="mt-2 grid gap-x-6 gap-y-3 sm:grid-cols-[11rem_1fr]">
            {step.fields.filter((f) => data[f].trim()).map((f) => (
              <div key={f} className="contents"><dt className="text-muted max-sm:-mb-3">{fieldLabels[f]}</dt><dd className="min-w-0 break-words whitespace-pre-wrap">{data[f]}</dd></div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}

export default function Create() {
  const [params] = useSearchParams()
  const [data, setData] = useState(() => initialRequest(params))
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Errors<SongField>>({})
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [failure, setFailure] = useState('')
  const [copied, setCopied] = useState(false)
  const card = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (status === 'sent') return
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data)) } catch { /* storage blocked: draft just is not kept */ }
  }, [data, status])

  const update = (field: SongField, value: string) => {
    // Details only apply to "Other", so they must not linger on another occasion.
    setData((d) => ({ ...d, [field]: value, ...(field === 'occasion' && value !== 'Other' ? { otherOccasion: '' } : {}) }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }
  const bind = (field: SongField) => ({ name: field, label: fieldLabels[field], value: data[field], error: errors[field], onValue: (v: string) => update(field, v) })

  const goTo = (next: number) => {
    setErrors({})
    setFailure('')
    setStep(next)
    card.current?.scrollIntoView({ block: 'start' })
  }

  const showErrors = (found: Errors<SongField>, fields: SongField[]) => {
    setErrors(found)
    const first = fields.find((f) => found[f])
    if (first) (document.getElementById(first) ?? document.querySelector<HTMLElement>(`[name="${first}"]`))?.focus()
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (status === 'sending') return
    if (step < REVIEW) {
      const { fields } = formSteps[step]
      const found = validateSong(data, fields)
      if (Object.keys(found).length) showErrors(found, fields)
      else goTo(step + 1)
      return
    }
    setStatus('sending')
    setFailure('')
    const result = await sendInquiry({ type: 'song', fields: { ...data }, website })
    if (result.ok) {
      try { sessionStorage.removeItem(DRAFT_KEY) } catch { /* nothing stored */ }
      setStatus('sent')
      card.current?.scrollIntoView({ block: 'start' })
    } else {
      setStatus('idle')
      setFailure(result.message)
    }
  }

  async function copyAnswers() {
    const text = (Object.keys(fieldLabels) as SongField[]).filter((f) => data[f].trim()).map((f) => `${fieldLabels[f]}: ${data[f]}`).join('\n')
    try { await navigator.clipboard.writeText(text); setCopied(true) } catch { setFailure('Copying was blocked by your browser. You can select the text above instead.') }
  }

  const fields = [
    <div className="grid gap-6 sm:grid-cols-2" key="you">
      <Field {...bind('name')} autoComplete="name" className="sm:col-span-2" />
      <Field {...bind('email')} type="email" autoComplete="email" placeholder="name@example.com" />
      <Field {...bind('phone')} type="tel" autoComplete="tel" placeholder="+91 90000 00000" />
    </div>,
    <div className="space-y-7" key="occasion">
      <ChoiceField {...bind('occasion')} options={occasions} />
      {data.occasion === 'Other' && <Field {...bind('otherOccasion')} label="What is the occasion?" placeholder="For example, a baby shower or a farewell" />}
    </div>,
    <div className="grid gap-8 sm:grid-cols-2" key="song">
      <ChoiceField {...bind('songFor')} label="Who is the song for?" options={songForOptions} className="sm:col-span-2" />
      <Field {...bind('recipientName')} autoComplete="off" />
      <Field {...bind('relationship')} placeholder="For example, married for ten years" />
      <Field {...bind('specialDate')} type="date" optional className="sm:max-w-60" />
      <ChoiceField {...bind('language')} options={languages} className="sm:col-span-2" />
      <ChoiceField {...bind('genre')} options={genres} className="sm:col-span-2" />
      <ChoiceField {...bind('mood')} options={moods} className="sm:col-span-2" />
    </div>,
    <div className="grid gap-7" key="story">
      <Field {...bind('memories')} label="Share your memories" hint="How did it begin? What do you always laugh about?" multiline rows={6} />
      <Field {...bind('moments')} hint="Turning points, trips, milestones." multiline rows={3} optional />
      <Field {...bind('personalMessage')} hint="What do you most want them to hear?" multiline rows={3} optional />
      <Field {...bind('names')} hint="Family, friends, pets, places, nicknames." multiline rows={2} optional />
      <Field {...bind('lyrics')} label="Specific lyrics or phrases" hint="Anything that must be in the song, word for word." multiline rows={2} optional />
      <Field {...bind('instructions')} label="Additional instructions" hint="Reference songs, a preferred voice, things to avoid." multiline rows={2} optional />
    </div>,
    <Summary data={data} onEdit={goTo} key="review" />,
  ]

  const intro = step < REVIEW ? formSteps[step].intro : 'Have a last look. You can edit anything before you send it.'

  return (
    <section className="relative min-h-screen overflow-clip pt-24 pb-10 sm:pb-24 sm:pt-40">
      <div className="aurora" />
      <Ribbon className="absolute top-20 left-1/2 w-[60rem] max-w-none -translate-x-1/2 opacity-25" />
      <div className="shell relative max-w-4xl!">
        <h1 className="display-lg text-center">Create Your Custom Song</h1>
        <p className="mx-auto mt-3 max-w-lg text-center text-lg max-sm:text-base sm:mt-4 text-muted">Five short steps. Your answers stay in this tab until you send them.</p>
        <div ref={card} className="mt-6 scroll-mt-20 rounded-card sm:mt-12 sm:scroll-mt-24 border border-white/10 bg-plum/90 p-5 shadow-glow sm:p-10">
          {status === 'sent' ? (
            <div role="status" className="py-14 text-center">
              <CircleCheck size={64} strokeWidth={1.4} className="mx-auto text-champagne" aria-hidden />
              <h2 className="mt-6 text-3xl font-medium sm:text-4xl">Your story is with us</h2>
              <p className="mx-auto mt-4 max-w-md text-lg text-muted">Thank you, {data.name.trim()}. We have received your request for {data.recipientName.trim()}'s song and will reply to {data.email.trim()}.</p>
              <ButtonLink to="/creations" variant="outline" className="mt-9">See our creations</ButtonLink>
            </div>
          ) : (
            <form noValidate onSubmit={submit}>
              <Progress step={step} onSelect={goTo} />
              <AnimatePresence mode="wait" initial={false} onExitComplete={() => heading.current?.focus({ preventScroll: true })}>
                <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.22 }} className="mt-6 min-h-72 sm:mt-8">
                  <h2 ref={heading} tabIndex={-1} className="text-3xl font-medium outline-none">{step < REVIEW ? formSteps[step].title : 'Ready to send?'}</h2>
                  <p className="mt-1 mb-6 text-muted sm:mt-2 sm:mb-8">{intro}</p>
                  {fields[step]}
                </motion.div>
              </AnimatePresence>
              <Honeypot value={website} onValue={setWebsite} />
              {failure && (
                <div className="mt-6"><FormAlert>
                  <p>{failure}</p>
                  <button type="button" onClick={copyAnswers} className="mt-2 min-h-11 underline underline-offset-4">{copied ? 'Copied to clipboard' : 'Copy my answers'}</button>
                </FormAlert></div>
              )}
              <div className="z-10 mt-8 flex gap-3 border-t border-line pt-6 max-sm:sticky max-sm:bottom-0 max-sm:-mx-5 max-sm:-mb-5 max-sm:rounded-b-card max-sm:bg-plum max-sm:px-5 max-sm:pt-3 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:mt-10 sm:justify-between">
                {step > 0 ? <Button variant="outline" onClick={() => goTo(step - 1)} disabled={status === 'sending'}><ArrowLeft size={18} /> <span className="max-sm:sr-only">Previous</span></Button> : <span className="max-sm:hidden" />}
                <Button type="submit" disabled={status === 'sending'} className="max-sm:flex-1">
                  {status === 'sending' ? <><LoaderCircle size={18} className="animate-spin" /> Sending</> : step === REVIEW ? 'Send my request' : <>Next <ArrowRight size={18} /></>}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
