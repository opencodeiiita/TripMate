import { useMemo, useState } from 'react';

import { MOCK_PLACES, type CategoryFilter, type Place } from './mockPlaces';

export type PlacesStatus = 'loading' | 'ready' | 'error';

/**
 * Single source of truth for Explore filtering.
 * Combines the search query and the selected category chip so the
 * two filters always work together.
 */
export function useFilteredPlaces() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [status, setStatus] = useState<PlacesStatus>('loading');

  // Simulated fetch — replaced by a real API call in a future issue.
  useMemo(() => {
    const timer = setTimeout(() => setStatus('ready'), 500);
    return () => clearTimeout(timer);
  }, []);

  const places = useMemo<Place[]>(() => {
    const q = query.trim().toLowerCase();
    return MOCK_PLACES.filter((place) => {
      const matchesCategory = category === 'All' || place.category === category;
      const matchesQuery = q.length === 0 || place.name.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return { query, setQuery, category, setCategory, places, status };
}
