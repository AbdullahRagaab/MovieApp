import axios from 'axios';
import { TMDB_API_KEY, TMDB_BASE_URL } from '../constants/api';

/**
 * Axios instance configured for TMDB API
 * All requests include the API key automatically
 */
const api = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// ============= MOVIES API =============

/**
 * Get trending movies
 * @param {string} timeWindow - 'day' or 'week'
 * @returns {Promise} Trending movies data
 */
export const getTrendingMovies = (timeWindow = 'week') =>
  api.get(`/trending/movie/${timeWindow}`);

/**
 * Get popular movies with pagination
 * @param {number} page - Page number
 * @returns {Promise} Popular movies data
 */
export const getPopularMovies = (page = 1) =>
  api.get('/movie/popular', { params: { page } });

/**
 * Get top-rated movies with pagination
 * @param {number} page - Page number
 * @returns {Promise} Top-rated movies data
 */
export const getTopRatedMovies = (page = 1) =>
  api.get('/movie/top_rated', { params: { page } });

/**
 * Get upcoming movies with pagination
 * @param {number} page - Page number
 * @returns {Promise} Upcoming movies data
 */
export const getUpcomingMovies = (page = 1) =>
  api.get('/movie/upcoming', { params: { page } });

/**
 * Get movie details by ID
 * @param {number} movieId - Movie ID
 * @returns {Promise} Movie details
 */
export const getMovieDetails = (movieId) =>
  api.get(`/movie/${movieId}`, {
    params: {
      append_to_response: 'credits,videos,similar,images',
    },
  });

/**
 * Discover movies with filters
 * @param {object} filters - Filter options (genres, year, sort_by, etc.)
 * @param {number} page - Page number
 * @returns {Promise} Filtered movies data
 */
export const discoverMovies = (filters = {}, page = 1) =>
  api.get('/discover/movie', {
    params: {
      ...filters,
      page,
      include_adult: false,
    },
  });

/**
 * Search movies by query
 * @param {string} query - Search query
 * @param {number} page - Page number
 * @returns {Promise} Search results
 */
export const searchMovies = (query, page = 1) =>
  api.get('/search/movie', {
    params: {
      query,
      page,
      include_adult: false,
    },
  });

// ============= TV SHOWS API =============

/**
 * Get popular TV shows
 * @param {number} page - Page number
 * @returns {Promise} Popular shows data
 */
export const getPopularShows = (page = 1) =>
  api.get('/tv/popular', { params: { page } });

/**
 * Get top-rated TV shows
 * @param {number} page - Page number
 * @returns {Promise} Top-rated shows data
 */
export const getTopRatedShows = (page = 1) =>
  api.get('/tv/top_rated', { params: { page } });

/**
 * Get TV shows airing today
 * @param {number} page - Page number
 * @returns {Promise} Airing today shows data
 */
export const getShowsAiringToday = (page = 1) =>
  api.get('/tv/on_the_air', { params: { page } });

/**
 * Get TV show details by ID
 * @param {number} showId - Show ID
 * @returns {Promise} Show details
 */
export const getShowDetails = (showId) =>
  api.get(`/tv/${showId}`, {
    params: {
      append_to_response: 'credits,videos,similar,images',
    },
  });

/**
 * Search TV shows by query
 * @param {string} query - Search query
 * @param {number} page - Page number
 * @returns {Promise} Search results
 */
export const searchShows = (query, page = 1) =>
  api.get('/search/tv', {
    params: {
      query,
      page,
      include_adult: false,
    },
  });

/**
 * Discover TV shows with filters
 * @param {object} filters - Filter options
 * @param {number} page - Page number
 * @returns {Promise} Filtered shows data
 */
export const discoverShows = (filters = {}, page = 1) =>
  api.get('/discover/tv', {
    params: {
      ...filters,
      page,
    },
  });

// ============= ACTORS API =============

/**
 * Get actor details by ID
 * @param {number} actorId - Actor ID
 * @returns {Promise} Actor details and credits
 */
export const getActorDetails = (actorId) =>
  api.get(`/person/${actorId}`, {
    params: {
      append_to_response: 'movie_credits,images',
    },
  });

/**
 * Search people (actors) by query
 * @param {string} query - Search query
 * @param {number} page - Page number
 * @returns {Promise} Search results
 */
export const searchPeople = (query, page = 1) =>
  api.get('/search/person', {
    params: {
      query,
      page,
      include_adult: false,
    },
  });

/**
 * Get popular actors
 * @param {number} page - Page number
 * @returns {Promise} Popular people data
 */
export const getPopularPeople = (page = 1) =>
  api.get('/person/popular', { params: { page } });

// ============= GENRES API =============

/**
 * Get list of movie genres
 * @returns {Promise} Movie genres
 */
export const getMovieGenres = () =>
  api.get('/genre/movie/list');

/**
 * Get list of TV show genres
 * @returns {Promise} TV show genres
 */
export const getTVGenres = () =>
  api.get('/genre/tv/list');

// ============= SEARCH API =============

/**
 * Multi-search (movies, shows, people)
 * @param {string} query - Search query
 * @param {number} page - Page number
 * @returns {Promise} Multi-search results
 */
export const multiSearch = (query, page = 1) =>
  api.get('/search/multi', {
    params: {
      query,
      page,
      include_adult: false,
    },
  });

export default api;
