import { Github, Globe, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import filmIcon from '../../public/icons8-film-white.png';

/**
 * Footer Component
 * Bottom navigation and information footer// Pagination
 */ 
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-slate-200 text-white px-3 py-2 rounded-lg font-bold text-xl">
                <img src={filmIcon} alt='Logo' className='w-8 h-8'/>
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-gray-100">
                Filmorama
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Your ultimate destination for movies, TV shows, and entertainment.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link
                  to="/movies"
                  className="hover:text-primary transition-colors"
                >
                  Movies
                </Link>
              </li>
              <li>
                <Link
                  to="/shows"
                  className="hover:text-primary transition-colors"
                >
                  TV Shows
                </Link>
              </li>
              <li>
                <Link
                  to="/genres"
                  className="hover:text-primary transition-colors"
                >
                  Genres
                </Link>
              </li>
              <li>
                <Link
                  to="/watchlist"
                  className="hover:text-primary transition-colors"
                >
                  Watchlist
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Data Source */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-4">
              Data Source
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              All movie and TV show data is powered by:
            </p>
            <a
              href="https://www.themoviedb.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-red-700 font-semibold text-sm"
            >
              The Movie Database (TMDB)
            </a>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4">
              <a
                href="https://abdullah-ragab-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                aria-label="Portfolio"
                >
                <Globe className="w-5 h-5" />
                </a>

                <a
                href="https://github.com/AbdullahRagaab"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                aria-label="GitHub"
                >
                <Github className="w-5 h-5" />
                </a>

              <a
                href="https://www.linkedin.com/in/abdullah-ragabb/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                aria-label="LinkedIn"
                >
                 <Linkedin className="w-5 h-5" />
              </a>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 dark:border-dark-border pt-8">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            © {currentYear} Filmorama. All rights reserved. | Abdullah Ragab
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
