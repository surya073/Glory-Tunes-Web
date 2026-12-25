import type { SongField, SongRequest } from '@/data/songForm'

export type Errors<K extends string> = Partial<Record<K, string>>

const isEmail = (v: string) => /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(v.trim())
const isPhone = (v: string) => /^[+\d][\d\s()-]*$/.test(v.trim()) && /^\d{7,15}$/.test(v.replace(/\D/g, ''))

export const checkName = (v: string) => (v.trim().length < 2 ? 'Please tell us your name.' : undefined)
export const checkEmail = (v: string) =>
  !v.trim() ? 'We need an email address to reply to you.' : !isEmail(v) ? 'That email does not look complete. Try name@example.com.' : undefined
export const checkPhone = (v: string, required: boolean) =>
  !v.trim() ? (required ? 'Please add a phone or WhatsApp number.' : undefined) : !isPhone(v) ? 'Please enter 7 to 15 digits, with your country code if you can.' : undefined

const required: Errors<SongField> = {
  occasion: 'Pick the occasion that fits best.',
  songFor: 'Who is this song for?',
  recipientName: 'What is their name? We would love to sing it right.',
  relationship: 'How do you know each other?',
  language: 'Which language should we write in?',
  genre: 'Pick a genre, or let us decide.',
  mood: 'How should the song feel?',
}

export function validateSong(data: SongRequest, fields: SongField[]): Errors<SongField> {
  const errors: Errors<SongField> = {}
  for (const field of fields) {
    let error: string | undefined
    if (field === 'name') error = checkName(data.name)
    else if (field === 'email') error = checkEmail(data.email)
    else if (field === 'phone') error = checkPhone(data.phone, true)
    else if (field === 'otherOccasion') error = data.occasion === 'Other' && !data.otherOccasion.trim() ? 'Tell us briefly what the occasion is.' : undefined
    else if (field === 'memories') error = data.memories.trim().length < 20 ? 'Share at least a sentence or two, so we have a story to work with.' : undefined
    else if (!data[field].trim()) error = required[field]
    if (error) errors[field] = error
  }
  return errors
}
