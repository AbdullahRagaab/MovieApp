// TMDB API Configuration
export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const TMDB_BACKDROP_URL = 'https://image.tmdb.org/t/p/w1280';

// Pagination
export const ITEMS_PER_PAGE = 20;

// Sort options
export const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Trending' },
  { value: 'vote_average.desc', label: 'Top Rated' },
  { value: 'release_date.desc', label: 'Newest' },
  { value: 'revenue.desc', label: 'Highest Grossing' },
];

// Genre IDs (for quick reference)
export const GENRES = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Science Fiction',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

// Rating ranges
export const RATING_OPTIONS = [
  { value: '8-10', label: '8.0 - 10.0 (Excellent)' },
  { value: '6-8', label: '6.0 - 8.0 (Good)' },
  { value: '4-6', label: '4.0 - 6.0 (Average)' },
  { value: '0-4', label: '0.0 - 4.0 (Poor)' },
];

// Year range
export const CURRENT_YEAR = new Date().getFullYear();
export const YEAR_OPTIONS = Array.from({ length: 30 }, (_, i) => ({
  value: CURRENT_YEAR - i,
  label: CURRENT_YEAR - i,
}));
