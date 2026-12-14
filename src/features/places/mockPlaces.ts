export type PlaceCategory =
  | 'Hotels'
  | 'Restaurants'
  | 'Cafes'
  | 'Attractions'
  | 'Parks'
  | 'Museums';

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
  emoji: string;
  description: string;
}

export const PLACE_CATEGORIES = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

export type CategoryFilter = (typeof PLACE_CATEGORIES)[number];

export const MOCK_PLACES: Place[] = [
  {
    id: 'the-hillview-hotel',
    name: 'The Hillview Hotel',
    category: 'Hotels',
    location: 'Mall Road, Shimla',
    emoji: '🏨',
    description: 'A heritage hotel with panoramic views of the Himalayas.',
  },
  {
    id: 'backpackers-den',
    name: 'Backpackers Den',
    category: 'Hotels',
    location: 'Zostel Road, McLeod Ganj',
    emoji: '🛏️',
    description: 'Budget stay popular with trekkers and solo travellers.',
  },
  {
    id: 'spice-garden-restaurant',
    name: 'Spice Garden Restaurant',
    category: 'Restaurants',
    location: 'MG Marg, Dharamshala',
    emoji: '🍛',
    description: 'North Indian thalis and momos with mountain views.',
  },
  {
    id: 'fishermans-wharf',
    name: "Fisherman's Wharf",
    category: 'Restaurants',
    location: 'Baga Beach, Goa',
    emoji: '🦐',
    description: 'Seafood grill house right on the beach.',
  },
  {
    id: 'corner-chai-house',
    name: 'Corner Chai House',
    category: 'Cafes',
    location: 'Park Street, Kolkata',
    emoji: '☕',
    description: 'Old-school adda serving cutting chai and egg rolls.',
  },
  {
    id: 'roastery-lab',
    name: 'Roastery Lab',
    category: 'Cafes',
    location: 'Indiranagar, Bengaluru',
    emoji: '🫘',
    description: 'Specialty coffee roasters with a minimalist cafe.',
  },
  {
    id: 'sunset-point',
    name: 'Sunset Point',
    category: 'Attractions',
    location: 'Chamundi Hills, Mysuru',
    emoji: '🌄',
    description: 'Popular cliff viewpoint famous for evening sunrises.',
  },
  {
    id: 'old-town-walk',
    name: 'Old Town Heritage Walk',
    category: 'Attractions',
    location: 'Jaipur',
    emoji: '🏛️',
    description: 'Guided walk through havelis and bazaars of the Pink City.',
  },
  {
    id: 'botanical-gardens',
    name: 'City Botanical Gardens',
    category: 'Parks',
    location: 'Ooty, Tamil Nadu',
    emoji: '🌳',
    description: 'Terraced gardens with rare orchids and a toy train.',
  },
  {
    id: 'riverside-park',
    name: 'Riverside Park',
    category: 'Parks',
    location: 'Sabarmati, Ahmedabad',
    emoji: '🌊',
    description: 'Long promenade along the river with evening food stalls.',
  },
  {
    id: 'national-art-gallery',
    name: 'National Art Gallery',
    category: 'Museums',
    location: 'Chennai',
    emoji: '🖼️',
    description: 'Tanjore paintings, bronze sculptures and colonial art.',
  },
  {
    id: 'science-centre',
    name: 'City Science Centre',
    category: 'Museums',
    location: 'Kolkata',
    emoji: '🔬',
    description: 'Interactive exhibits on space, dinosaurs and inventions.',
  },
];
