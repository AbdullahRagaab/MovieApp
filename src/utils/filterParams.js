import { SORT_OPTIONS, RATING_OPTIONS } from '../constants/api';

export const DEFAULT_SORT = 'popularity.desc';

const validSorts = SORT_OPTIONS.map((o) => o.value);
const validRatings = RATING_OPTIONS.map((o) => o.value);

/**
 * Read movie filters from URL search params.
 * Unknown or broken values fall back to the defaults.
 */
export const parseFilters = (params) => {
  const sort = params.get('sort');
  const rating = params.get('rating');
  const year = parseInt(params.get('year'), 10);
  const page = parseInt(params.get('page'), 10);
  const genres = (params.get('genres') || '')
    .split(',')
    .map((g) => parseInt(g, 10))
    .filter((g) => Number.isInteger(g) && g > 0);

  return {
    sortBy: validSorts.includes(sort) ? sort : DEFAULT_SORT,
    selectedRating: validRatings.includes(rating) ? rating : null,
    selectedYear: Number.isInteger(year) && year >= 1870 && year <= 2100 ? year : null,
    selectedGenres: [...new Set(genres)],
    currentPage: Number.isInteger(page) && page >= 1 ? Math.min(page, 500) : 1,
  };
};

/**
 * Return new URLSearchParams with a patch applied.
 * Any change to a filter sends the user back to page 1 unless the patch sets the page.
 */
export const applyFilters = (params, patch) => {
  const current = { ...parseFilters(params), ...patch };
  if (!('currentPage' in patch)) current.currentPage = 1;

  const next = new URLSearchParams(params);
  ['sort', 'genres', 'rating', 'year', 'page'].forEach((k) => next.delete(k));
  if (current.sortBy !== DEFAULT_SORT) next.set('sort', current.sortBy);
  if (current.selectedGenres.length) next.set('genres', current.selectedGenres.join(','));
  if (current.selectedRating) next.set('rating', current.selectedRating);
  if (current.selectedYear) next.set('year', String(current.selectedYear));
  if (current.currentPage > 1) next.set('page', String(current.currentPage));
  return next;
};
