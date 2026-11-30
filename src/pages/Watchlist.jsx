import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import MovieCard from '../components/MovieCard';
import { useWatchlistStore } from '../store/watchlistStore';
import { usePageTitle } from '../hooks/usePageTitle';

const toCardData = (i) => ({
  id: i.id,
  title: i.title,
  name: i.title,
  poster_path: i.poster_path,
  vote_average: i.vote_average,
  release_date: i.date,
  first_air_date: i.date,
  overview: i.overview,
});

const Watchlist = () => {
  usePageTitle('My Watchlist');
  const items = useWatchlistStore((s) => s.items);
  const clear = useWatchlistStore((s) => s.clear);

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Remove everything from your watchlist?')) clear();
            }}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary"
          >
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Bookmark className="w-12 h-12 text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Your watchlist is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Use the bookmark on any movie or show to save it here. It is stored in this browser.
          </p>
          <Link to="/movies" className="px-5 py-2 bg-primary text-white rounded-lg font-medium">
            Browse movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 auto-rows-max">
          {items.map((i) => (
            <MovieCard key={i.key} movie={toCardData(i)} isShow={i.type === 'tv'} />
          ))}
        </div>
      )}
    </MainLayout>
  );
};

export default Watchlist;
