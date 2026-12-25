import type { Occasion } from './songForm'

export interface Service {
  id: string
  title: string
  image: string
  alt: string
  /** CSS object-position, for photos whose subject is off-centre */
  focus?: string
  short: string
  description: string
  suitableFor: string
  useCases: string[]
  /** Pre-selects the occasion in the request form */
  occasion: Occasion
  /** Pre-fills the "tell us the occasion" field when occasion is Other */
  otherOccasion?: string
}

export const services: Service[] = [
  {
    id: 'birthday', title: 'Birthday Songs', image: 'birthday', alt: 'Lit candles on a birthday cake in a dark room',
    short: 'Their name, their quirks, their year, sung back to them.',
    description: 'A birthday song that could only belong to one person. We build it from their nicknames, habits, milestones and the stories everyone tells about them.',
    suitableFor: 'Partners, children, parents, best friends and milestone birthdays.',
    useCases: ['Played as the cake comes out', 'A first birthday keepsake', 'A surprise for a 50th or 60th'], occasion: 'Birthday',
  },
  {
    id: 'wedding', title: 'Wedding Songs', image: 'wedding', alt: 'Bride and groom in traditional dress under warm string lights', focus: '50% 25%',
    short: 'Walk in, dance or say thank you to music that tells how you met.',
    description: 'Your love story as the soundtrack to the day. Entrance music, a first dance or a tribute to both families, written around how you found each other.',
    suitableFor: 'Couples, and the siblings, parents or friends planning a surprise for them.',
    useCases: ['The couple entrance', 'The first dance', 'Background for the wedding film'], occasion: 'Wedding',
  },
  {
    id: 'anniversary', title: 'Wedding Anniversary Songs', image: 'anniversary', alt: 'An older couple holding hands in a golden field',
    short: 'Every year you have shared, gathered into one melody.',
    description: 'From the first home to the hard years to the quiet mornings, an anniversary song looks back over everything you built together.',
    suitableFor: 'Couples celebrating each other, and children celebrating their parents.',
    useCases: ['A 25th or 50th anniversary party', 'A private gift at dinner', 'Music for a photo slideshow'], occasion: 'Anniversary',
  },
  {
    id: 'love', title: 'Love Songs', image: 'love', alt: 'Silhouette of a couple about to kiss at sunset', focus: '50% 80%',
    short: 'The things you feel but never quite manage to say.',
    description: 'You give us the feeling and the details. We find the words and melody that say it properly, in your language and your style.',
    suitableFor: 'Anyone with something to say to the person they love.',
    useCases: ["A Valentine's Day gift", 'A long-distance message', 'Just because'], occasion: 'Love',
  },
  {
    id: 'proposal', title: 'Proposal Songs', image: 'proposal', alt: 'Close view of hands wearing an engagement ring',
    short: 'Let the last line of the song be the question.',
    description: 'A song that builds through your story and leads up to the moment you ask. Tell us how you plan to propose and we shape the song around it.',
    suitableFor: 'Anyone about to ask the biggest question of their life.',
    useCases: ['Played during the proposal', 'A lead-in to the ring', 'Music for the proposal video'], occasion: 'Proposal',
  },
  {
    id: 'friendship', title: 'Friendship Songs', image: 'friendship', alt: 'Friends laughing together around a table',
    short: 'Inside jokes, old photos and the people who were there.',
    description: 'For the friends who became family. Funny, nostalgic or loud, with every inside joke you are brave enough to include.',
    suitableFor: 'Best friends, college groups, school friends and colleagues.',
    useCases: ['A reunion anthem', 'A farewell gift', "Friendship Day"], occasion: 'Friendship',
  },
  {
    id: 'couple', title: 'Couple Songs', image: 'couple', alt: 'A couple dancing on a beach, reflected in the water',
    short: 'One song that belongs to the two of you.',
    description: 'Not tied to any date, just to you. A duet-style song told from both sides, with both of your names, places and memories in it.',
    suitableFor: 'Couples who want a song to call their own.',
    useCases: ['A duet from two points of view', 'Reels and travel videos', 'A new-home celebration'], occasion: 'Love',
  },
  {
    id: 'family', title: 'Family Songs', image: 'family', alt: 'Parents laughing while hugging their young child',
    short: 'The sound of home, with everyone in it.',
    description: 'A song about the people who raised you or the ones you are raising. We weave in names, traditions and the small things that make your family yours.',
    suitableFor: 'Parents, siblings, grandparents and whole households.',
    useCases: ['A family reunion', 'A housewarming', 'A lullaby with your child’s name'], occasion: 'Family',
  },
  {
    id: 'baby-shower', title: 'Baby Shower Songs', image: 'baby-shower', alt: 'An expectant mother holding her belly beside a cake',
    short: 'A first song for someone who has not arrived yet.',
    description: 'Hopes, blessings and a promise or two, set to something gentle. A song to play at the shower and again years later.',
    suitableFor: 'Parents-to-be, and the grandparents and friends hosting for them.',
    useCases: ['The baby shower itself', 'A name or gender reveal', 'A keepsake lullaby'], occasion: 'Other', otherOccasion: 'Baby shower',
  },
  {
    id: 'parents-day', title: "Mother's Day & Father's Day Songs", image: 'parents', alt: 'A father carrying his child on his shoulders by the sea',
    short: 'The thank you they never ask for.',
    description: 'A thank you for the early mornings, the advice and the sacrifices they never mentioned, told through the memories you still carry.',
    suitableFor: 'Sons and daughters of any age, and grandchildren too.',
    useCases: ["Mother's Day or Father's Day", "A parent's retirement", 'A message from siblings together'], occasion: 'Family',
  },
  {
    id: 'graduation', title: 'Graduation Songs', image: 'graduation', alt: 'A hand holding up a graduation cap',
    short: 'For the late nights that finally paid off.',
    description: 'Celebrate the effort as well as the result. Uplifting songs for the graduate, or for the batch that got through it together.',
    suitableFor: 'Graduates, proud parents, teachers and entire classes.',
    useCases: ['A graduation party', 'A batch farewell video', 'A gift from parents'], occasion: 'Other', otherOccasion: 'Graduation',
  },
  {
    id: 'memorial', title: 'Memorial & Tribute Songs', image: 'memorial', alt: 'Small candles floating on dark water',
    short: 'A gentle way to keep someone close.',
    description: 'A respectful tribute to someone who is missed. We take care with every word, and follow your lead on tone, faith and what to include.',
    suitableFor: 'Families and friends honouring someone they love.',
    useCases: ['A remembrance gathering', 'A yearly tribute', 'Music for a memory film'], occasion: 'Other', otherOccasion: 'Memorial / tribute',
  },
  {
    id: 'surprise', title: 'Special Surprise Songs', image: 'surprise', alt: 'A gift wrapped with a wide ribbon',
    short: 'The gift nobody sees coming.',
    description: 'You share the secrets, we keep them. A surprise song works for any moment when an ordinary present will not do.',
    suitableFor: 'Anyone planning a moment worth filming.',
    useCases: ['A welcome-home surprise', 'An apology that lands', 'A promotion or new job'], occasion: 'Other', otherOccasion: 'Special surprise',
  },
  {
    id: 'custom', title: 'Custom Requests', image: 'custom', alt: 'A musician playing acoustic guitar in dramatic light',
    short: 'Something else in mind? Tell us the story.',
    description: 'If your occasion is not on this list, it is still worth a song. Describe what you are imagining and we will work out the rest together.',
    suitableFor: 'Stories, teams, brands and ideas that do not fit a category.',
    useCases: ['A team or school anthem', 'A song for a pet', 'A theme for your event'], occasion: 'Other',
  },
]

const pick = (id: string, override: Partial<Service> = {}): Service => ({
  ...services.find((s) => s.id === id)!,
  ...override,
})

/** The eight grouped cards on the home page */
export const featuredServices: Service[] = [
  pick('wedding'),
  pick('birthday'),
  pick('anniversary', { title: 'Anniversary Songs' }),
  pick('friendship'),
  pick('love', { title: 'Love & Proposal Songs' }),
  pick('family'),
  pick('surprise', { title: 'Special Occasion Songs', short: 'Baby showers, graduations, tributes and surprises.', otherOccasion: undefined }),
  pick('custom'),
]

export function requestUrl(service: Service) {
  const params = new URLSearchParams({ occasion: service.occasion })
  if (service.otherOccasion) params.set('details', service.otherOccasion)
  return `/create?${params}`
}
