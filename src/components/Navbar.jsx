import { Moon, Sun, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useThemeStore } from '../store/themeStore';
import SearchBar from './SearchBar';
import { motion } from 'framer-motion';
import filmIcon from '../../public/icons8-film-white.png';


/**
 * Navbar Component
 * Top navigation bar with branding, theme toggle, and search
 */
const Navbar = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useThemeStore();
  const [showSearchModal, setShowSearchModal] = useState(false);

  return (
    <>
      <nav className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="bg-slate-200 text-white px-3 py-2 rounded-lg font-bold text-xl">
                <img src={filmIcon} alt='Logo' className='w-8 h-8'/>
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-gray-100 hidden sm:inline">
                Filmorama
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                to="/movies"
                className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors font-medium"
              >
                Movies
              </Link>
              <Link
                to="/shows"
                className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors font-medium"
              >
                TV Shows
              </Link>
              <Link
                to="/genres"
                className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors font-medium"
              >
                Genres
              </Link>
              <Link
                to="/watchlist"
                className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors font-medium"
              >
                Watchlist
              </Link>
              <Link
                to="/dashboard"
                className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors font-medium"
              >
                Dashboard
              </Link>
            </div>

            {/* Right Section - Search, Theme Toggle */}
            <div className="flex items-center gap-4">
              {/* Search Button */}
              <button
                onClick={() => setShowSearchModal(true)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors"
                aria-label="Open search"
              >
                <Search className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => {
                  toggleTheme();
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-gray-300" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-700" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      {showSearchModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20"
          onClick={() => setShowSearchModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white dark:bg-dark-card rounded-lg p-8 w-full max-w-2xl mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <SearchBar onClose={() => setShowSearchModal(false)} />
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;
