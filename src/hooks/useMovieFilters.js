import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { parseFilters, applyFilters } from '../utils/filterParams';

/**
 * Movie filters kept in the URL, so they can be shared and survive a refresh.
 * Every setter changes one filter and resets the page to 1 (except setCurrentPage).
 */
export const useMovieFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const update = (patch) => setSearchParams(applyFilters(searchParams, patch));

  return {
    ...filters,
    setSelectedGenres: (selectedGenres) => update({ selectedGenres }),
    setSelectedRating: (selectedRating) => update({ selectedRating }),
    setSelectedYear: (selectedYear) => update({ selectedYear }),
    setSortBy: (sortBy) => update({ sortBy }),
    setCurrentPage: (currentPage) => update({ currentPage }),
    resetFilters: () => setSearchParams(new URLSearchParams()),
  };
};
