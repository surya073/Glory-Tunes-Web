import { ButtonLink } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'

export default function NotFound() {
  return (
    <div className="min-h-[80vh]">
      <PageHero lines={['This page', 'missed its cue.']}>
        <p>The link may be old or mistyped. Let's get you back to the music.</p>
        <ButtonLink to="/" className="mt-8">Back to home</ButtonLink>
      </PageHero>
    </div>
  )
}
