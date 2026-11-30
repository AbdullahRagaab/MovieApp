import { Bookmark } from 'lucide-react';
import { useWatchlistStore, toItem } from '../store/watchlistStore';

/**
 * Save / remove a movie or show from the watchlist.
 * variant "card" is a small round button for posters, "full" is a labelled button.
 */
const WatchlistButton = ({ movie, isTv = false, variant = 'card' }) => {
  const item = toItem(movie, isTv);
  const saved = useWatchlistStore((s) => s.items.some((i) => i.key === item.key));
  const toggle = useWatchlistStore((s) => s.toggle);
  const label = saved ? 'Remove from watchlist' : 'Add to watchlist';

  const onClick = (e) => {
    // The card is wrapped in a link, so stop the click from navigating
    e.preventDefault();
    e.stopPropagation();
    toggle(item);
  };

  if (variant === 'full') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium border transition-colors ${
          saved
            ? 'bg-primary text-white border-primary'
            : 'border-gray-300 dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-border'
        }`}
      >
        <Bookmark className={`w-5 h-5 ${saved ? 'fill-white' : ''}`} />
        {saved ? 'In watchlist' : 'Add to watchlist'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      className="absolute top-2 left-2 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <Bookmark className={`w-4 h-4 ${saved ? 'fill-white' : ''}`} />
    </button>
  );
};

export default WatchlistButton;
