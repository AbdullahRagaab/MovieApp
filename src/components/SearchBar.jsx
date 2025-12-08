import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useSearchStore } from '../store/searchStore';
import { debounce } from '../utils/helpers';

/**
 * SearchBar Component
 * Global search functionality for movies, shows, and actors
 */
const SearchBar = ({ onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const { addRecentSearch, recentSearches } = useSearchStore();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      addRecentSearch(query);
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setQuery('');
      onClose?.();
    }
  };

  const handleRecentSearch = (search) => {
    navigate(`/search?q=${encodeURIComponent(search)}`);
    setQuery('');
    onClose?.();
  };

  return (
    <div className="w-full max-w-2xl">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="relative mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search movies, shows, and actors..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white dark:bg-dark-card border-2 border-gray-300 dark:border-dark-border rounded-lg py-3 px-4 pl-12 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-50 transition-colors"
            autoFocus
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
      </form>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="bg-white dark:bg-dark-card rounded-lg p-4 border border-gray-200 dark:border-dark-border">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Recent Searches
          </p>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((search) => (
              <button
                key={search}
                onClick={() => handleRecentSearch(search)}
                className="bg-gray-100 dark:bg-dark-border text-gray-900 dark:text-gray-100 px-3 py-1 rounded-full text-sm hover:bg-primary hover:text-white transition-colors"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
