export type PlaceCategory =
  | 'Hotels'
  | 'Restaurants'
  | 'Cafes'
  | 'Attractions'
  | 'Parks'
  | 'Museums';

export const CATEGORY_FILTERS = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

export type CategoryFilter = (typeof CATEGORY_FILTERS)[number];

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
  imageUrl?: string;
}

export const MOCK_PLACES: Place[] = [
  {
    id: 'place-grand-horizon-hotel',
    name: 'Grand Horizon Hotel',
    category: 'Hotels',
    location: 'Downtown Waterfront',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
  },
  {
    id: 'place-harbor-bistro',
    name: 'Harborview Bistro & Kitchen',
    category: 'Restaurants',
    location: 'Old Town Pier',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  },
  {
    id: 'place-roastery-lane',
    name: 'Roastery Lane Coffee House',
    category: 'Cafes',
    location: 'Arts District',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80',
  },
  {
    id: 'place-skyline-observatory',
    name: 'Skyline Observatory Deck',
    category: 'Attractions',
    location: 'Midtown Tower',
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
  },
  {
    id: 'place-botanical-gardens',
    name: 'Central Botanical Gardens & Conservatory',
    category: 'Parks',
    location: 'Westside Parklands',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
  },
  {
    id: 'place-maritime-museum',
    name: 'National Maritime Heritage Museum',
    category: 'Museums',
    location: 'Harbor Quarter',
    imageUrl: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800&q=80',
  },
  {
    id: 'place-cedar-inn',
    name: 'Cedar & Stone Boutique Inn',
    category: 'Hotels',
    location: 'Historic Quarter',
  },
  {
    id: 'place-green-leaf-cafe',
    name: 'Green Leaf Tea & Pastry',
    category: 'Cafes',
    location: 'University Avenue',
  },
];
