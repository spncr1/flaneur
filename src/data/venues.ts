export type Category = 'Cafe' | 'Bar' | 'Museum' | 'Park' | 'Shop';
export type Vibe = 'Chill' | 'Grunge' | 'Classy' | 'Sultry';
export type Venue = {
  id: string;
  name: string;
  category: Category;
  vibes: Vibe[];
  address: string;
  hours: string;
  rating: number;
  image: string;
  gallery?: string[];
  description?: string;
  badge?: string;
};

export const venues: Venue[] = [
  { id: 'fabrique', name: 'Fabrique', category: 'Cafe', vibes: ['Chill', 'Classy'], address: 'Odengatan 42, 113 51 Stockholm', hours: '7:30am - 6pm', rating: 4.07, image: '/images/fabrique-card.png', gallery: ['/images/fabrique-main.png', '/images/fabrique-pastry.png'], description: 'A cosy cafe in the heart of Odenplan. Come here for a traditional Swedish pastry, coffee or sandwich.' },
  { id: 'vasa-museum', name: 'Vasa Museum', category: 'Museum', vibes: ['Classy'], address: 'Galärvarvsvägen 14, 115 21 Stockholm', hours: '10am - 8pm', rating: 3, image: '/images/vasa.png', badge: 'CROWD FAVOURITE' },
  { id: 'tradgarden', name: 'Tradgarden', category: 'Bar', vibes: ['Grunge', 'Sultry'], address: 'Hammarby Slussväg 2, 118 60 Stockholm', hours: '10pm - 3am', rating: 4, image: '/images/tradgarden.png', badge: 'SPECIAL EVENT' },
  { id: 'djurgarden', name: 'Djurgarden', category: 'Park', vibes: ['Chill'], address: '115 21 Stockholm', hours: 'Open all day', rating: 4, image: '/images/djurgarden.png' },
  { id: 'twang', name: 'Twang', category: 'Bar', vibes: ['Grunge'], address: 'Katarina Bagata 25, 116 39 Stockholm', hours: '1pm - 11pm', rating: 4, image: '/images/twang.png' },
  { id: 'humana', name: 'Humana Second Hand', category: 'Shop', vibes: ['Grunge'], address: 'Gamla Brogatan 26, 111 20 Stockholm', hours: '11am - 6pm', rating: 3, image: '/images/humana.png' },
  { id: 'pub-anchor', name: 'Pub Anchor', category: 'Bar', vibes: ['Grunge'], address: 'Sveavägen 90, 113 59 Stockholm', hours: '1pm - 3am', rating: 4, image: '/images/pub-anchor.png' },
  { id: 'roq', name: 'RoQ', category: 'Bar', vibes: ['Grunge'], address: 'Gyldengatan 2, 113 27 Stockholm', hours: '5pm - 1am', rating: 3, image: '/images/roq.png' }
];

export const featuredIds = ['fabrique', 'vasa-museum', 'tradgarden', 'djurgarden'];
export const vibeIds = ['twang', 'humana', 'pub-anchor', 'roq'];
export const itineraryDays = ['7 March', '8 March', '9 March'] as const;
