export interface InvitationCardItem {
  id: number;
  title: string;
  subtitle: string;
  imageSrc: string;
  hdImageSrc: string;
  pdfLabel: string;
  alt: string;
  lines: string[];
  linkedEventId?: 'haldi' | 'nikah' | 'walima';
  mapsUrl?: string;
}

export interface WeddingEvent {
  id: 'haldi' | 'nikah' | 'walima';
  dayLabel: string;
  title: string;
  tagline: string;
  date: string;
  hijriDate?: string;
  time: string;
  venue: string;
  addressLines: string[];
  mapsUrl: string;
  cardIndex: number;
  note?: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  note?: string;
}

export interface HostContact {
  name: string;
  addressLines: string[];
  phones: string[];
}

const env = import.meta.env as Record<string, string | undefined>;

/**
 * Verified Google Maps destinations preserved from the existing invitation site,
 * with environment overrides for configurability.
 */
export const MAP_DESTINATIONS = {
  haldi:
    env.VITE_MAP_HALDI_URL || 'https://maps.app.goo.gl/eAcVa2rR7vu4FN1w5',
  nikah:
    env.VITE_MAP_NIKAH_URL ||
    'https://maps.app.goo.gl/RHBVBe4mky7cJqX58?g_st=ac',
  walima:
    env.VITE_MAP_WALIMA_URL ||
    'https://www.google.com/maps/search/?api=1&query=Dalal+Hall+Kanthariya+Bharuch+Gujarat',
} as const;

/**
 * WhatsApp share destination & optional archive webhook configuration.
 */
export const BLESSING_INTEGRATIONS = {
  whatsappNumber: '447436855894',
  webhookUrl: env.VITE_BLESSING_WEBHOOK_URL?.trim() || '',
} as const;

export const BLESSING_CHIPS: string[] = [
  'Happiness',
  'Blessing',
  'Dua / Prayers',
  'Love & Togetherness',
  'Prosperity',
  'Good Health',
  'Long Happy Life',
];

export const NIKAH_TIMELINE: TimelineItem[] = [
  {
    time: '10:00 AM',
    title: 'Guest Arrival',
    note: 'Warm welcome of family and elders at Jumla Hall, Sansrod',
  },
  {
    time: '11:00 AM',
    title: 'Lunch',
    note: 'A joyful feast shared with Family and Friends',
  },
  {
    time: 'After Namaz-E-Zohar',
    title: 'Nikah Ceremony',
    note: '13th Rajjab Hijri 1448 · In Sha Allah',
  },
  {
    time: '3:00 PM',
    title: 'Blessing & Duas',
    note: 'Sharing warmth, duas, and family portraits',
  },
];

export const INVITATION_CARDS: InvitationCardItem[] = [
  {
    id: 1,
    title: 'Rasm-e-Haldi',
    subtitle: '22 December 2026',
    imageSrc: '/cards/card-1.webp',
    hdImageSrc: '/cards/card-1-hd.webp',
    pdfLabel: 'Card 1 · Pre-Wedding Celebration',
    alt: 'Wedding invitation card 1: Pre-Wedding Celebration Rasm-e-Haldi on 22 December 2026 at B-20/21, Siraj Park Society, Near Tarn Kuva, Bharuch',
    lines: [
      'Pre-Wedding Celebration',
      'Rasm-e-Haldi',
      '22 December 2026',
      'B-20/21, Siraj Park Society, Near Tarn Kuva, Bharuch',
    ],
    linkedEventId: 'haldi',
    mapsUrl: MAP_DESTINATIONS.haldi,
  },
  {
    id: 2,
    title: 'Walima Invitation',
    subtitle: 'Thursday, 24 December 2026',
    imageSrc: '/cards/card-2.webp',
    hdImageSrc: '/cards/card-2-hd.webp',
    pdfLabel: 'Card 2 · MS Monogram & Host Details',
    alt: 'Wedding invitation card 2: Walima Invitation with ornate gold MS monogram, On Thursday 24th December 2026, Mr. MUSTAK VALLI MALA, B-20/21, Siraj Park Society, Near Tran Kuwa, Bharuch',
    lines: [
      'Walima Invitation',
      'MS Monogram',
      'On Thursday 24th December 2026',
      'Mr. MUSTAK VALLI MALA,',
      'B-20/21, Siraj Park Society, Near Tran Kuwa, Bharuch.',
      'Mo.: 7201030228 | 9724624852',
    ],
    linkedEventId: 'walima',
    mapsUrl: MAP_DESTINATIONS.haldi,
  },
  {
    id: 3,
    title: 'Mujammil Weds Samira',
    subtitle: 'With the Blessings of Allah',
    imageSrc: '/cards/card-3.webp',
    hdImageSrc: '/cards/card-3-hd.webp',
    pdfLabel: 'Card 3 · Couple Crest & Title Card',
    alt: 'Wedding invitation card 3: With the Blessings of Allah, Walima Invitation, Mujammil Weds Samira with gold floral crest',
    lines: [
      'SM / MS Floral Crest',
      'WITH THE BLESSINGS OF ALLAH',
      'WALIMA INVITATION',
      'Mujammil Weds Samira',
    ],
  },
  {
    id: 4,
    title: 'Family Compliments',
    subtitle: 'With Best Compliments From',
    imageSrc: '/cards/card-4.webp',
    hdImageSrc: '/cards/card-4-hd.webp',
    pdfLabel: 'Card 4 · With Best Compliments From',
    alt: 'Wedding invitation card 4: With Best Compliments From Yakub Mala, Mustakim Mala (UK), Salim Mala (UK), Mo. Husain Mala, Faruk Mala (UK), Safwan Mala (UK), Suhail Mala (UK), Ubaid Mala (UK) & All Mala family',
    lines: [
      'With Best Compliments From',
      'Yakub Mala',
      'Mustakim Mala (UK)',
      'Salim Mala (UK)',
      'Mo. Husain Mala',
      'Faruk Mala (UK)',
      'Safwan Mala (UK)',
      'Suhail Mala (UK)',
      'Ubaid Mala (UK)',
      '& All Mala family',
    ],
  },
  {
    id: 5,
    title: 'Walima Ceremony',
    subtitle: '24 December 2026 · 11:00 AM',
    imageSrc: '/cards/card-5.webp',
    hdImageSrc: '/cards/card-5-hd.webp',
    pdfLabel: 'Card 5 · Walima Venue & Timing',
    alt: 'Wedding invitation card 5: Walima Invitation, In Sha Allah, On Thursday 24th December 2026 (14th Rajjab Hijri 1448) at 11:00 am, Dalal Hall, Kanthariya',
    lines: [
      'WALIMA INVITATION',
      'In Sha Allah',
      'On Thursday 24th December 2026',
      '(14th Rajjab Hijri 1448)',
      'at: 11:00 am',
      'Dalal Hall, Kanthariya',
    ],
    linkedEventId: 'walima',
    mapsUrl: MAP_DESTINATIONS.walima,
  },
  {
    id: 6,
    title: 'Nikah Ceremony',
    subtitle: '23 December 2026 · After Namaz-E-Zohar',
    imageSrc: '/cards/card-6.webp',
    hdImageSrc: '/cards/card-6-hd.webp',
    pdfLabel: 'Card 6 · Nikah Ceremony',
    alt: 'Wedding invitation card: Nikah Ceremony, In Sha Allah, On Wednesday 23rd December 2026 (13th Rajjab Hijri 1448), after Namaz-E-Zohar, Jumla Hall, Sansrod',
    lines: [
      'NIKAH CEREMONY',
      'In Sha Allah',
      'On Wednesday 23rd December 2026',
      '(13th Rajjab Hijri 1448)',
      'after Namaz-E-Zohar',
      'Jumla Hall, Sansrod',
    ],
    linkedEventId: 'nikah',
    mapsUrl: MAP_DESTINATIONS.nikah,
  },
  {
    id: 7,
    title: 'Family Invitation',
    subtitle: 'Mr & Mrs Mustak Valli Mala',
    imageSrc: '/cards/card-7.webp',
    hdImageSrc: '/cards/card-7-hd.webp',
    pdfLabel: 'Card 7 · Formal Family Invitation',
    alt: 'Wedding invitation card 7: Mr & Mrs MUSTAK VALLI MALA request the pleasure of your company to grace the auspicious occasion of the Walima Ceremony of their beloved Son Mujammil Weds Samira (D/o. Mr. Altafhusain Ismail Ranguni)',
    lines: [
      'Mr & Mrs MUSTAK VALLI MALA',
      'Request the pleasure of your company',
      'to grace the auspicious occasion',
      'of the Walima Ceremony',
      'of their beloved Son',
      'Mujammil Weds Samira',
      '(D/o. Mr. Altafhusain Ismail Ranguni)',
    ],
    linkedEventId: 'walima',
  },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'haldi',
    dayLabel: 'Day One · Pre-Wedding',
    title: 'Rasm-e-Haldi',
    tagline: 'Blessings, Traditional Rituals & Family Warmth',
    date: 'Tuesday, 22 December 2026',
    time: 'Residence Celebration',
    venue: 'Siraj Park Society',
    addressLines: ['B-20/21, Siraj Park Society,', 'Near Tran Kuwa, Bharuch'],
    mapsUrl: MAP_DESTINATIONS.haldi,
    cardIndex: 0,
  },
  {
    id: 'nikah',
    dayLabel: 'Day Two · The Big Day',
    title: 'Nikah Ceremony',
    tagline: 'Sacred Union & Prayers',
    date: 'Wednesday, 23 December 2026',
    hijriDate: '13th Rajjab Hijri 1448',
    time: 'After Namaz-E-Zohar',
    venue: 'Jumla Hall, Sansrod',
    addressLines: ['Jumla Hall,', 'Sansrod, Bharuch'],
    mapsUrl: MAP_DESTINATIONS.nikah,
    cardIndex: 5,
    note: 'In Sha Allah',
  },
  {
    id: 'walima',
    dayLabel: 'Day Three · Banquet',
    title: 'Walima Ceremony',
    tagline: 'Auspicious Reception Feast',
    date: 'Thursday, 24 December 2026',
    hijriDate: '14th Rajjab Hijri 1448',
    time: '11:00 AM',
    venue: 'Dalal Hall, Kanthariya',
    addressLines: ['Dalal Hall,', 'Kanthariya, Bharuch'],
    mapsUrl: MAP_DESTINATIONS.walima,
    cardIndex: 4,
    note: 'In Sha Allah',
  },
];

export const HOST_DETAILS: HostContact = {
  name: 'Mr. & Mrs. Mustak Valli Mala',
  addressLines: ['B-20/21, Siraj Park Society,', 'Near Tran Kuwa, Bharuch'],
  phones: ['7201030228', '9724624852'],
};

export const FAMILY_COMPLIMENTS: string[] = [
  'Yakub Mala',
  'Mustakim Mala (UK)',
  'Salim Mala (UK)',
  'Mo. Husain Mala',
  'Faruk Mala (UK)',
  'Safwan Mala (UK)',
  'Suhail Mala (UK)',
  'Ubaid Mala (UK)',
  '& All Mala family',
];
