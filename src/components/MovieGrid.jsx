import MovieCard from './MovieCard';

/**
 * MovieGrid Component
 * Displays a responsive grid of movies/shows
 * @param {array} movies - Array of movie/show objects
 * @param {boolean} isShow - Whether items are TV shows
 * @param {boolean} isLoading - Loading state
 */
const MovieGrid = ({ movies = [], isShow = false, isLoading = false }) => {
  return (
    <div className="w-full">
      {isLoading ? (
        // Skeleton Loading
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array(20)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="shimmer rounded-lg h-96"></div>
            ))}
        </div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 auto-rows-max">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} isShow={isShow} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            No movies found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your filters or search query
          </p>
        </div>
      )}
    </div>
  );
};

export default MovieGrid;
