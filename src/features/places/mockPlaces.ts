export type PlaceCategory =
  | 'Attractions'
  | 'Hotels'
  | 'Cafes'
  | 'Restaurants'
  | 'Parks'
  | 'Museums';

export type Place = {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
  image: string | null;
};
export const mockPlaces: Place[] = [
  // INDIA
  {
    id: 'place-001',
    name: 'Taj Mahal',
    category: 'Attractions',
    location: 'Agra, Uttar Pradesh, India',
    image:  'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'place-002',
    name: 'Taj Lake Palace',
    category: 'Hotels',
    location: 'Udaipur, Rajasthan, India',
    image: null,
  },
  {
    id: 'place-003',
    name: 'Indian Coffee House',
    category: 'Cafes',
    location: 'Kolkata, West Bengal, India',
    image: null,
  },
  {
    id: 'place-004',
    name: 'Leopold Cafe',
    category: 'Restaurants',
    location: 'Mumbai, Maharashtra, India',
    image: null,
  },
  {
    id: 'place-005',
    name: 'Lodhi Garden',
    category: 'Parks',
    location: 'New Delhi, India',
    image: null,
  },
  {
    id: 'place-006',
    name: 'Indian Museum',
    category: 'Museums',
    location: 'Kolkata, West Bengal, India',
    image: null,
  },
  {
    id: 'place-007',
    name: 'Hawa Mahal',
    category: 'Attractions',
    location: 'Jaipur, Rajasthan, India',
    image: null,
  },
  {
    id: 'place-008',
    name: 'The Oberoi Udaivilas',
    category: 'Hotels',
    location: 'Udaipur, Rajasthan, India',
    image: null,
  },
  {
    id: 'place-009',
    name: 'Cubbon Park',
    category: 'Parks',
    location: 'Bengaluru, Karnataka, India',
    image: null,
  },

  // INTERNATIONAL
  {
    id: 'place-010',
    name: 'Eiffel Tower',
    category: 'Attractions',
    location: 'Paris, France',
image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=800&auto=format&fit=crop',  },
  {
    id: 'place-011',
    name: 'Burj Al Arab',
    category: 'Hotels',
    location: 'Dubai, UAE',
    image: null,
  },
  {
    id: 'place-012',
    name: 'Central Park',
    category: 'Parks',
    location: 'New York, USA',
    image: null,
  },
  {
    id: 'place-013',
    name: 'Louvre Museum',
    category: 'Museums',
    location: 'Paris, France',
    image: null,
  },
  {
    id: 'place-014',
    name: 'Colosseum',
    category: 'Attractions',
    location: 'Rome, Italy',
    image: null,
  },
  {
    id: 'place-015',
    name: 'Cafe de Flore',
    category: 'Cafes',
    location: 'Paris, France',
    image: null,
  },
  {
    id: 'place-016',
    name: 'Statue of Liberty',
    category: 'Attractions',
    location: 'New York, USA',
    image: null,
  },
  {
    id: 'place-017',
    name: 'Marina Bay Sands',
    category: 'Hotels',
    location: 'Singapore',
    image: null,
  },
  {
    id: 'place-018',
    name: 'British Museum',
    category: 'Museums',
    location: 'London, UK',
    image: null,
  },
];
