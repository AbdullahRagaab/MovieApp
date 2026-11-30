import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import ErrorState from '../components/ErrorState';
import { discoverMovies, getMovieGenres } from '../api/tmdbApi';
import { useFiltersStore } from '../store/filtersStore';
import { SORT_OPTIONS, RATING_OPTIONS, YEAR_OPTIONS } from '../constants/api';

/**
 * Movies Page
 * Browse and filter movies with pagination
 */
const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const {
    selectedGenres,
    selectedRating,
    selectedYear,
    sortBy,
    currentPage,
    setSelectedGenres,
    setSelectedRating,
    setSelectedYear,
    setSortBy,
    setCurrentPage,
    resetFilters,
  } = useFiltersStore();

  // Fetch genres on mount
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await getMovieGenres();
        const genreMap = {};
        response.data.genres.forEach((g) => {
          genreMap[g.id] = g.name;
        });
        setGenres(response.data.genres);
      } catch (error) {
        console.error('Error fetching genres:', error);
      }
    };

    fetchGenres();
  }, []);

  // Fetch movies based on filters
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(false);

        const filters = {
          sort_by: sortBy,
          page: currentPage,
        };

        // Add genre filter
        if (selectedGenres.length > 0) {
          filters.with_genres = selectedGenres.join('|');
        }

        // Add year filter
        if (selectedYear) {
          filters['primary_release_year'] = selectedYear;
        }

        // Ignore titles with only a handful of votes when ranking by rating
        if (sortBy === 'vote_average.desc') {
          filters['vote_count.gte'] = 200;
        }

        // Add rating filter
        if (selectedRating) {
          const [minRating, maxRating] = selectedRating.split('-').map(Number);
          filters['vote_average.gte'] = minRating;
          filters['vote_average.lte'] = maxRating;
          filters['vote_count.gte'] = Math.max(filters['vote_count.gte'] || 0, 50);
        }

        const response = await discoverMovies(filters, currentPage);
        setMovies(response.data.results);
        setTotalPages(Math.min(response.data.total_pages, 500));
      } catch (error) {
        console.error('Error fetching movies:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [selectedGenres, selectedYear, selectedRating, sortBy, currentPage, reloadKey]);

  const handleGenreToggle = (genreId) => {
    setSelectedGenres(
      selectedGenres.includes(genreId)
        ? selectedGenres.filter((g) => g !== genreId)
        : [...selectedGenres, genreId]
    );
    setCurrentPage(1);
  };

  const handleRatingChange = (rating) => {
    setSelectedRating(selectedRating === rating ? null : rating);
    setCurrentPage(1);
  };

  const handleYearChange = (year) => {
    setSelectedYear(selectedYear === year ? null : year);
    setCurrentPage(1);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Discover Movies
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Explore thousands of movies with advanced filters
          </p>
        </motion.div>

        {/* Filters Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {/* Sort Filter */}
          <div className="card p-4">
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-3">
              Sort By
            </h3>
            <div className="space-y-2">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSortChange(option.value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    sortBy === option.value
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 dark:bg-dark-border text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Genre Filter */}
          <div className="card p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">
                Genres
              </h3>
              {selectedGenres.length > 0 && (
                <button
                  onClick={() => setSelectedGenres([])}
                  className="text-xs text-primary hover:text-red-700"
                >
                  Clear
                </button>
              )}
            </div>
                <div className="space-y-2 max-h-48 overflow-y-auto scrollbar scrollbar-thin scrollbar-thumb-primary scrollbar-track-dark-card">
              {genres.map((genre) => (
                <label
                  key={genre.id}
                  className="flex items-center cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedGenres.includes(genre.id)}
                    onChange={() => handleGenreToggle(genre.id)}
                    className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-2 focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    {genre.name}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="card p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">
                Rating
              </h3>
              {selectedRating && (
                <button
                  onClick={() => setSelectedRating(null)}
                  className="text-xs text-primary hover:text-red-700"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="space-y-2">
              {RATING_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleRatingChange(option.value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                    selectedRating === option.value
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 dark:bg-dark-border text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Year Filter */}
          <div className="card p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">
                Year
              </h3>
              {selectedYear && (
                <button
                  onClick={() => setSelectedYear(null)}
                  className="text-xs text-primary hover:text-red-700"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto scrollbar scrollbar-thin scrollbar-thumb-primary scrollbar-track-dark-card">
              {YEAR_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleYearChange(option.value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                    selectedYear === option.value
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 dark:bg-dark-border text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Active Filters Display */}
        {(selectedGenres.length > 0 ||
          selectedRating ||
          selectedYear) && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              Active Filters:
            </span>
            {selectedGenres.map((genreId) => {
              const genre = genres.find((g) => g.id === genreId);
              return (
                <span
                  key={genreId}
                  className="bg-primary text-white px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {genre?.name}
                  <button
                    onClick={() => handleGenreToggle(genreId)}
                    className="hover:bg-red-700 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              );
            })}
            {selectedRating && (
              <span className="bg-primary text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                Rating: {selectedRating}
                <button
                  onClick={() => setSelectedRating(null)}
                  className="hover:bg-red-700 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedYear && (
              <span className="bg-primary text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                Year: {selectedYear}
                <button
                  onClick={() => setSelectedYear(null)}
                  className="hover:bg-red-700 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={() => resetFilters()}
              className="text-sm text-primary hover:text-red-700 font-semibold"
            >
              Reset All
            </button>
          </div>
        )}

        {/* Results Count */}
        <div className="flex justify-between items-center">
          <p className="text-gray-600 dark:text-gray-400">
            Showing page {currentPage} of {totalPages} ({movies.length} movies)
          </p>
        </div>

        {/* Movies Grid */}
        {error ? (
          <ErrorState message="Could not load movies." onRetry={() => setReloadKey((k) => k + 1)} />
        ) : (
          <MovieGrid movies={movies} isLoading={loading} />
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </MainLayout>
  );
};

export default Movies;
