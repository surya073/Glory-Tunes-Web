export const trackCategories = ['Birthday', 'Wedding', 'Anniversary', 'Love', 'Friendship', 'Family', 'Others'] as const
export type TrackCategory = (typeof trackCategories)[number]

export interface Track {
  id: string
  title: string
  category: TrackCategory
  style: string
  description: string
  cover: string
  /** Path inside /public. Leave out to show the song without a play button. */
  audio?: string
}

/**
 * DEMO DATA. All five entries play the same sample until the other songs arrive.
 * To replace one: drop the MP3 in /public/audio, then update its `audio`, `title`,
 * `style` and `description` here. Set `isDemoCatalogue` to false when all are real.
 */
export const isDemoCatalogue = true

/** Undefined when the file is missing, so its play button is hidden. */
const audioFile = (name: string) => (__AUDIO_FILES__.includes(name) ? `/audio/${name}` : undefined)

const sample = audioFile('sample-1.mp3')

export const tracks: Track[] = [
  { id: 'love', title: 'Always You', category: 'Love', style: 'Acoustic ballad', cover: 'cover-love', audio: sample, description: 'A tender ballad with piano, acoustic guitar, flute and strings.' },
  { id: 'wedding', title: 'The Day We Began', category: 'Wedding', style: 'Romantic', cover: 'cover-wedding', audio: sample, description: 'Our wedding song is on its way.' },
  { id: 'birthday', title: 'Make a Wish', category: 'Birthday', style: 'Celebration', cover: 'cover-birthday', audio: sample, description: 'Our birthday song is on its way.' },
  { id: 'anniversary', title: 'Still Holding On', category: 'Anniversary', style: 'Classic', cover: 'cover-anniversary', audio: sample, description: 'Our anniversary song is on its way.' },
  { id: 'friendship', title: 'Same Old Us', category: 'Friendship', style: 'Feel-good', cover: 'cover-friendship', audio: sample, description: 'Our friendship song is on its way.' },
]

export const hasAudio = tracks.some((t) => t.audio)
