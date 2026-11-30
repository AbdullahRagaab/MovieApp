import { motion } from 'framer-motion';
import { Star, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TMDB_IMAGE_BASE_URL } from '../constants/api';
import WatchlistButton from './WatchlistButton';
import { formatRating, truncateText } from '../utils/helpers';

/**
 * MovieCard Component
 * Displays individual movie/show information with hover effects
 * @param {object} movie - Movie/show data object
 * @param {boolean} isShow - Whether it's a TV show
 */
const MovieCard = ({ movie, isShow = false }) => {
  const id = movie.id;
  const title = movie.title || movie.name;
  const image = movie.poster_path;
  const rating = movie.vote_average;
  const releaseDate = movie.release_date || movie.first_air_date;

  const isTv = isShow || movie.media_type === 'tv';
  const to = isTv ? `/show/${id}` : `/movie/${id}`;

  return (
    <Link to={to} className="block w-full max-w-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg">
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="card-hover w-full"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-t-lg h-64 bg-gray-200 dark:bg-dark-border">
        {image ? (
          <img
            src={`${TMDB_IMAGE_BASE_URL}${image}`}
            alt={title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="500" height="750"%3E%3Crect fill="%23333" width="500" height="750"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="%23999" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400 dark:from-dark-border dark:to-gray-700">
            <span className="text-gray-600 dark:text-gray-300">No Image</span>
          </div>
        )}

        {/* Overlay with Play Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center"
        >
          <div className="bg-primary p-3 rounded-full">
            <Play className="w-6 h-6 text-white fill-white" />
          </div>
        </motion.div>

        <WatchlistButton movie={movie} isTv={isTv} />

        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-full text-sm font-bold flex items-center gap-1">
          <Star className="w-4 h-4 fill-white" />
          {formatRating(rating)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mb-2 truncate">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {new Date(releaseDate).getFullYear() || 'N/A'}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 line-clamp-2">
          {truncateText(movie.overview, 80)}
        </p>
      </div>
    </motion.div>
    </Link>
  );
};

export default MovieCard;
