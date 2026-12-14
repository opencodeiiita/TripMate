export const PLACE_CATEGORIES = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

export type PlaceCategory = (typeof PLACE_CATEGORIES)[number];
export type SpecificPlaceCategory = Exclude<PlaceCategory, 'All'>;

export interface Place {
  id: string;
  name: string;
  category: SpecificPlaceCategory;
  location: string;
  accentColor: string;
}

export const MOCK_PLACES: Place[] = [
  {
    id: 'place-hotel-aurora',
    name: 'Aurora Grand Residency',
    category: 'Hotels',
    location: 'Civil Lines, Prayagraj',
    accentColor: '#3B82F6',
  },
  {
    id: 'place-hotel-riverview',
    name: 'Sangam Riverview Inn',
    category: 'Hotels',
    location: 'Daraganj Riverside',
    accentColor: '#2563EB',
  },
  {
    id: 'place-rest-spice-courtyard',
    name: 'The Spice Courtyard & Kitchen',
    category: 'Restaurants',
    location: 'MG Marg, Civil Lines',
    accentColor: '#EF4444',
  },
  {
    id: 'place-rest-claypot',
    name: 'Claypot Heritage Dining',
    category: 'Restaurants',
    location: 'Katra Market Road',
    accentColor: '#DC2626',
  },
  {
    id: 'place-cafe-roast-theory',
    name: 'Roast Theory Espresso Bar',
    category: 'Cafes',
    location: 'Tagore Town',
    accentColor: '#D97706',
  },
  {
    id: 'place-cafe-jhalwa-brew',
    name: 'Jhalwa Courtyard Roasters & Bakery',
    category: 'Cafes',
    location: 'Jhalwa Main Road',
    accentColor: '#B45309',
  },
  {
    id: 'place-attr-triveni',
    name: 'Triveni Sangam Promenade',
    category: 'Attractions',
    location: 'Sangam Confluence',
    accentColor: '#8B5CF6',
  },
  {
    id: 'place-attr-fort',
    name: 'Allahabad Fort Ramparts',
    category: 'Attractions',
    location: 'Yamuna Bank Road',
    accentColor: '#7C3AED',
  },
  {
    id: 'place-park-chandrashekhar',
    name: 'Chandrashekhar Azad Botanical Park',
    category: 'Parks',
    location: 'George Town',
    accentColor: '#10B981',
  },
  {
    id: 'place-park-minto',
    name: 'Madan Mohan Malaviya Park',
    category: 'Parks',
    location: 'Yamuna Bridge East',
    accentColor: '#059669',
  },
  {
    id: 'place-museum-allahabad',
    name: 'Prayagraj National Art & History Museum',
    category: 'Museums',
    location: 'Kamla Nehru Road',
    accentColor: '#EC4899',
  },
  {
    id: 'place-museum-anand',
    name: 'Anand Bhavan Heritage House Museum',
    category: 'Museums',
    location: 'Allenganj',
    accentColor: '#DB2777',
  },
];

export function filterPlaces(
  places: readonly Place[],
  searchQuery: string,
  selectedCategory: PlaceCategory,
): Place[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return places.filter((place) => {
    const matchesCategory =
      selectedCategory === 'All' || place.category === selectedCategory;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return place.name.toLowerCase().includes(normalizedQuery);
  });
}
