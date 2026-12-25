import { useState, type FormEvent } from 'react'
import { CircleCheck, LoaderCircle } from 'lucide-react'
import { occasions } from '@/data/songForm'
import { sendInquiry } from '@/lib/inquiry'
import { checkEmail, checkName, checkPhone, type Errors } from '@/lib/validation'
import { ContactLines } from '@/components/layout/Footer'
import { Button, ButtonLink } from '@/components/ui/Button'
import { ChoiceField, Field, FormAlert, Honeypot } from '@/components/ui/Field'
import { PageHero } from '@/components/ui/PageHero'
import { SocialLinks, WhatsAppCta } from '@/components/ui/Social'

const empty = { name: '', email: '', phone: '', occasion: '', message: '' }
type Key = keyof typeof empty

export default function Contact() {
  const [data, setData] = useState(empty)
  const [errors, setErrors] = useState<Errors<Key>>({})
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [failure, setFailure] = useState('')

  const bind = (key: Key) => ({
    name: key, value: data[key], error: errors[key],
    onValue: (value: string) => { setData((d) => ({ ...d, [key]: value })); setErrors((e) => ({ ...e, [key]: undefined })) },
  })

  async function submit(event: FormEvent) {
    event.preventDefault()
    const found: Errors<Key> = {
      name: checkName(data.name), email: checkEmail(data.email), phone: checkPhone(data.phone, false),
      message: data.message.trim().length < 10 ? 'Tell us a little more, so we can give you a useful reply.' : undefined,
    }
    setErrors(found)
    const first = (Object.keys(found) as Key[]).find((k) => found[k])
    if (first) return document.getElementById(first)?.focus()

    setStatus('sending')
    setFailure('')
    const result = await sendInquiry({ type: 'contact', fields: data, website })
    if (result.ok) { setStatus('sent'); setData(empty) } else { setStatus('idle'); setFailure(result.message) }
  }

  return (
    <>
      <PageHero lines={['Say hello.', 'We are listening.']}>
        <p>Have a question, or not sure where to begin? Send us a message. If you already know the song you want, the request form is quicker.</p>
        <ButtonLink to="/create" variant="outline" className="mt-7">Go to the song request form</ButtonLink>
      </PageHero>
      <section className="shell grid gap-12 pb-28 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div className="rounded-card border border-line bg-plum p-6 sm:p-10">
          {status === 'sent' ? (
            <div role="status" className="py-16 text-center">
              <CircleCheck size={56} strokeWidth={1.5} className="mx-auto text-champagne" aria-hidden />
              <h2 className="mt-6 text-3xl font-medium">Message sent</h2>
              <p className="mx-auto mt-3 max-w-sm text-muted">Thank you for writing to us. We will reply to the email address you gave.</p>
              <Button variant="outline" className="mt-8" onClick={() => setStatus('idle')}>Send another message</Button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
              <h2 className="text-3xl font-medium sm:col-span-2">Send a message</h2>
              <Field {...bind('name')} label="Your name" autoComplete="name" className="sm:col-span-2" />
              <Field {...bind('email')} label="Email" type="email" autoComplete="email" />
              <Field {...bind('phone')} label="Phone number" type="tel" autoComplete="tel" optional />
              <ChoiceField {...bind('occasion')} label="Occasion (optional)" options={occasions} className="sm:col-span-2" />
              <Field {...bind('message')} label="Message" multiline rows={5} className="sm:col-span-2" />
              <Honeypot value={website} onValue={setWebsite} />
              {failure && <div className="sm:col-span-2"><FormAlert>{failure}</FormAlert></div>}
              <Button type="submit" disabled={status === 'sending'} className="sm:col-span-2 sm:justify-self-start">
                {status === 'sending' ? <><LoaderCircle size={18} className="animate-spin" /> Sending</> : 'Send message'}
              </Button>
            </form>
          )}
        </div>
        <aside className="space-y-10 lg:pt-10">
          <div><h2 className="mb-4 text-2xl font-medium">Prefer to chat?</h2><WhatsAppCta /></div>
          <div><h2 className="mb-2 text-2xl font-medium">Contact details</h2><ContactLines /></div>
          <div><h2 className="mb-4 text-2xl font-medium">Follow along</h2><SocialLinks /></div>
        </aside>
      </section>
    </>
  )
}
