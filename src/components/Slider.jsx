import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MovieCard from './MovieCard';

/**
 * Slider Component
 * Displays a carousel of movies with navigation arrows
 * @param {array} movies - Array of movie objects
 * @param {string} title - Slider title
 */
const Slider = ({ movies = [], title = 'Featured Movies' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Adjust items per page based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerPage(1);
      else if (window.innerWidth < 768) setItemsPerPage(2);
      else if (window.innerWidth < 1024) setItemsPerPage(3);
      else if (window.innerWidth < 1280) setItemsPerPage(4);
      else setItemsPerPage(5);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, movies.length - itemsPerPage) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev >= movies.length - itemsPerPage ? 0 : prev + 1
    );
  };

  const visibleMovies = movies.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        {title}
      </h2>

      <div className="relative">
<div className="flex gap-4 overflow-y-hidden overflow-x-auto scrollbar scrollbar-thumb-primary scrollbar-track-dark-card scrollbar-thin">
          <AnimatePresence mode="wait">
            {visibleMovies.map((movie, index) => (
              <motion.div
                key={`${currentIndex}-${index}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5"
              >
                <MovieCard movie={movie} isShow={false} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        {movies.length > itemsPerPage && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/3 -translate-y-1/2 -translate-x-4 z-10 bg-primary hover:bg-red-700 text-white rounded-full p-2 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-4 z-10 bg-primary hover:bg-red-700 text-white rounded-full p-2 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      {/* Indicator Dots */}
      {movies.length > itemsPerPage && (
        <div className="flex justify-center gap-2 mt-6">
          {Array(Math.ceil(movies.length / itemsPerPage))
            .fill(0)
            .map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i * itemsPerPage)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === Math.floor(currentIndex / itemsPerPage)
                    ? 'bg-primary w-8'
                    : 'bg-gray-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
        </div>
      )}
    </div>
  );
};

export default Slider;
