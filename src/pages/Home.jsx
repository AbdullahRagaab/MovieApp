import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ErrorState from '../components/ErrorState';
import Slider from '../components/Slider';
import MovieGrid from '../components/MovieGrid';
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from '../api/tmdbApi';
import { TMDB_BACKDROP_URL } from '../constants/api';
import { usePageTitle } from '../hooks/usePageTitle';

/**
 * Home Page
 * Landing page with featured content and popular movies
 */
const Home = () => {
  usePageTitle('');
  const navigate = useNavigate();
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(false);
        const [trending, popular, topRated, upcoming] = await Promise.all([
          getTrendingMovies('week'),
          getPopularMovies(1),
          getTopRatedMovies(1),
          getUpcomingMovies(1),
        ]);

        const trendingData = trending.data.results;
        setTrendingMovies(trendingData);
        setPopularMovies(popular.data.results);
        setTopRatedMovies(topRated.data.results);
        setUpcomingMovies(upcoming.data.results);

        // Set featured movie (first trending)
        setFeaturedMovie(trendingData[0]);
      } catch (error) {
        console.error('Error fetching home data:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [reloadKey]);

  const handlePlayClick = () => {
    if (featuredMovie) {
      navigate(`/movie/${featuredMovie.id}`);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="space-y-8">
          <div className="shimmer h-96 rounded-lg"></div>
          <div className="shimmer h-64 rounded-lg"></div>
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <ErrorState message="Could not load movies." onRetry={() => setReloadKey((k) => k + 1)} />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-16">
        {/* Hero Section */}
        {featuredMovie && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-96 md:h-screen rounded-lg overflow-hidden group"
          >
            {/* Background Image */}
            <img
              src={`${TMDB_BACKDROP_URL}${featuredMovie.backdrop_path}`}
              alt={featuredMovie.title}
              className="w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 max-w-2xl">
                  {featuredMovie.title}
                </h1>
                <p className="text-gray-200 text-lg md:text-xl max-w-xl mb-6 line-clamp-3">
                  {featuredMovie.overview}
                </p>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={handlePlayClick}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    Watch Now
                  </button>
                  <button
                    onClick={() => navigate(`/movie/${featuredMovie.id}`)}
                    className="btn-secondary"
                  >
                    Learn More
                  </button>
                </div>

                {/* Info */}
                <div className="flex gap-6 mt-6 text-sm text-gray-300">
                  <div>
                    <p className="text-gray-400">Rating</p>
                    <p className="text-lg font-bold text-primary">
                      {featuredMovie.vote_average.toFixed(1)}/10
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400">Year</p>
                    <p className="text-lg font-bold text-white">
                      {new Date(featuredMovie.release_date).getFullYear()}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Trending Slider */}
        <Slider
          movies={trendingMovies}
          title="Trending This Week"
        />

        {/* Popular Movies */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Popular Movies
          </h2>
          <MovieGrid movies={popularMovies.slice(0, 10)} />
        </div>

        {/* Top Rated Movies */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Top Rated Movies
          </h2>
          <MovieGrid movies={topRatedMovies.slice(0, 10)} />
        </div>

        {/* Upcoming Movies */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Upcoming Movies
          </h2>
          <MovieGrid movies={upcomingMovies.slice(0, 10)} />
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-red-600 text-white rounded-lg p-12 text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Explore More</h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Discover thousands of movies and TV shows. Find your next favorite
            entertainment.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => navigate('/movies')}
              className="bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Browse Movies
            </button>
            <button
              onClick={() => navigate('/shows')}
              className="bg-white text-primary hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Browse Shows
            </button>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default Home;
