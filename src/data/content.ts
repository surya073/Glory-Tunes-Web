import { Clapperboard, Fingerprint, Gift, Heart, Music4, PenLine, type LucideIcon } from 'lucide-react'

export interface Step {
  title: string
  short: string
  detail: string
  points: string[]
  image: string
  alt: string
}

export const steps: Step[] = [
  {
    title: 'Share Your Story', short: 'Tell us who the song is for, the occasion and the memories that matter.',
    detail: 'Everything starts with you. Our request form walks you through the occasion, the person and the memories behind the song. Write the way you would tell a friend; we look after the rhymes.',
    points: ['Who it is for and what you are celebrating', 'Names, places and moments to include', 'Any lines or phrases that must be in the song'],
    image: 'writing', alt: 'Someone writing in a notebook with a guitar on their lap',
  },
  {
    title: 'Choose Your Style', short: 'Pick the genre, mood and language that feel right.',
    detail: 'A soft acoustic ballad and a dance-floor anthem can tell the same story very differently. Choose the language, genre and mood, and mention any songs you already love.',
    points: ['Language of the lyrics', 'Genre, from acoustic to folk to hip-hop', 'Mood, from romantic to playful'],
    image: 'cta', alt: 'Mixing desk faders lit in violet light',
  },
  {
    title: 'We Create Your Song', short: 'Your story becomes lyrics, melody and a finished recording.',
    detail: 'The Glory Tunes team shapes your details into lyrics, finds the melody and produces the track in the style you picked. If something in your story needs clarifying, we get in touch.',
    points: ['Lyrics written around your story', 'Melody and arrangement in your style', 'Vocals, mixing and finishing'],
    image: 'studio', alt: 'Studio microphone in a dark recording room',
  },
  {
    title: 'Receive Your Song', short: 'Listen, share your thoughts, then press play on the big day.',
    detail: 'You hear the song and tell us how it feels. Once you are happy, we deliver the finished version, ready to play, gift or add to a film.',
    points: ['Listen and share your feedback', 'Final song delivered digitally', 'Yours to play when the moment comes'],
    image: 'listening', alt: 'A person wearing headphones, looking into the distance',
  },
]

export interface Reason { icon: LucideIcon; title: string; text: string }

export const reasons: Reason[] = [
  { icon: Fingerprint, title: 'Completely personalized songs', text: 'No templates with a name dropped in. Each song is written for one person, one story, one moment.' },
  { icon: Heart, title: 'Emotion-focused creativity', text: 'We start with how you want them to feel, then choose every word and chord to get there.' },
  { icon: Music4, title: 'Multiple music styles', text: 'Acoustic, classical, folk, pop, hip-hop and more.' },
  { icon: Gift, title: 'Unique gifts and memories', text: 'A present nobody else can give, and one that never wears out.' },
  { icon: Clapperboard, title: 'Dedicated creative process', text: 'Clear steps from first idea to final track, with your input along the way.' },
  { icon: PenLine, title: 'Made around your story', text: 'Your names, places and private jokes go right into the lyrics.' },
]

/**
 * PLACEHOLDERS, not real reviews. Replace with genuine customer reviews and set
 * `placeholder` to false on each one to remove its label.
 */
/** Entries marked `placeholder: true` are hidden. For a real review, replace the text and set it to false. */
export const testimonials = [
  { quote: 'This space is reserved for a customer’s words about hearing their birthday song for the first time.', name: 'Customer name', occasion: 'Birthday song', placeholder: true },
  { quote: 'This space is reserved for a couple’s review of the song made for their wedding day.', name: 'Customer name', occasion: 'Wedding song', placeholder: true },
  { quote: 'This space is reserved for a review from someone who surprised their parents with an anniversary song.', name: 'Customer name', occasion: 'Anniversary song', placeholder: true },
]

/** Shown beside the logo while scrolling, after "A song for your". Keep each one short. */
export const songForYour = [
  'life partner 💍', 'best friend 🤗', 'mom ❤️', 'dad 💪', 'little one 👶', 'sister 🎀', 'brother 😎',
  'grandparents 🌸', 'first love 💘', 'wedding day 💒', 'birthday star 🎂', 'anniversary 🥂', 'big proposal 💐',
]
