import { Check } from 'lucide-react'
import { steps } from '@/data/content'
import { ButtonLink } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'

const prepare = [
  { title: 'Three memories', text: 'One funny, one tender, one only the two of you know.' },
  { title: 'The right names', text: 'Spelled out, with how to pronounce them if it is not obvious.' },
  { title: 'A song they love', text: 'It tells us more about their taste than any genre label.' },
  { title: 'Your date', text: 'If there is a big day, tell us early so we can plan around it.' },
]

export default function HowItWorks() {
  return (
    <>
      <PageHero lines={['You tell it.', 'We compose it.', 'They feel it.']}>
        <p>You do not need to know anything about music. Here is what happens between your first message and the finished song.</p>
      </PageHero>

      <ol className="shell space-y-6 pb-10">
        {steps.map((step, i) => (
          <li key={step.title} className="lg:sticky" style={{ top: `${6.5 + i}rem` }}>
            <Reveal className="grid overflow-hidden rounded-card border border-line bg-plum lg:min-h-[29rem] lg:grid-cols-2">
              <Photo name={step.image} alt={step.alt} className="max-lg:aspect-16/9" />
              <div className="flex flex-col justify-center p-6 sm:p-12">
                <p className="font-display text-lg text-orchid">Step {i + 1} of {steps.length}</p>
                <h2 className="mt-2 text-3xl font-medium tracking-tight sm:text-5xl">{step.title}</h2>
                <p className="mt-4 text-ivory/85 sm:text-lg">{step.detail}</p>
                <ul className="mt-6 space-y-2.5">{step.points.map((p) => <li key={p} className="flex gap-3 text-muted"><Check size={20} className="mt-0.5 shrink-0 text-champagne" aria-hidden />{p}</li>)}</ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <section className="section shell">
        <Reveal><h2 className="display-lg max-w-2xl">Helpful to have before you start</h2></Reveal>
        <ul className="mt-7 grid gap-x-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {prepare.map((item, i) => (
            <Reveal as="li" key={item.title} index={i} className="border-t border-line py-4 sm:py-6">
              <h3 className="text-xl font-medium">{item.title}</h3><p className="mt-1 text-muted sm:mt-2">{item.text}</p>
            </Reveal>
          ))}
        </ul>
        <ButtonLink to="/create" className="mt-8">Start your request</ButtonLink>
      </section>
      <CtaBand />
    </>
  )
}
