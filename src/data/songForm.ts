export const occasions = ['Birthday', 'Wedding', 'Anniversary', 'Love', 'Friendship', 'Family', 'Proposal', 'Other'] as const
export type Occasion = (typeof occasions)[number]

export const languages = ['Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam', 'Kannada', 'Other / mix']
export const genres = ['Acoustic', 'Romantic melody', 'Pop', 'Classical', 'Folk', 'Hip-hop / Rap', 'Rock', 'Devotional', 'You decide']
export const moods = ['Romantic', 'Joyful', 'Emotional', 'Nostalgic', 'Playful', 'Uplifting', 'Peaceful']
export const songForOptions = ['Partner', 'Parent', 'Child', 'Sibling', 'Friend', 'Myself', 'A group', 'Someone else']

export interface SongRequest {
  name: string
  email: string
  phone: string
  occasion: string
  otherOccasion: string
  songFor: string
  recipientName: string
  relationship: string
  specialDate: string
  language: string
  genre: string
  mood: string
  memories: string
  moments: string
  personalMessage: string
  names: string
  lyrics: string
  instructions: string
}

export type SongField = keyof SongRequest

export const emptyRequest: SongRequest = {
  name: '', email: '', phone: '', occasion: '', otherOccasion: '', songFor: '', recipientName: '', relationship: '',
  specialDate: '', language: '', genre: '', mood: '', memories: '', moments: '', personalMessage: '', names: '',
  lyrics: '', instructions: '',
}

export const fieldLabels: Record<SongField, string> = {
  name: 'Your name', email: 'Email', phone: 'Phone / WhatsApp', occasion: 'Occasion', otherOccasion: 'About the occasion',
  songFor: 'Song for', recipientName: "Recipient's name", relationship: 'Your relationship', specialDate: 'Special date',
  language: 'Language', genre: 'Genre', mood: 'Mood', memories: 'Memories', moments: 'Special moments',
  personalMessage: 'Personal message', names: 'Important names', lyrics: 'Lyrics or phrases', instructions: 'Anything else',
}

export const formSteps: { title: string; intro: string; fields: SongField[] }[] = [
  { title: 'About you', intro: 'So we know who we are writing with.', fields: ['name', 'email', 'phone'] },
  { title: 'The occasion', intro: 'What are we celebrating?', fields: ['occasion', 'otherOccasion'] },
  { title: 'The song', intro: 'Who is it for, and how should it sound?', fields: ['songFor', 'recipientName', 'relationship', 'specialDate', 'language', 'genre', 'mood'] },
  { title: 'Your story', intro: 'Write freely. Small details make the best lyrics.', fields: ['memories', 'moments', 'personalMessage', 'names', 'lyrics', 'instructions'] },
]
