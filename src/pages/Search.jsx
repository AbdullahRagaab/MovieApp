import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import ErrorState from '../components/ErrorState';
import { multiSearch } from '../api/tmdbApi';
import { TMDB_IMAGE_BASE_URL } from '../constants/api';
import { usePageTitle } from '../hooks/usePageTitle';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Search = () => {
  const query = useQuery().get('q') || '';
  usePageTitle(query ? `Search: ${query}` : 'Search');
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  // New query starts again from page 1
  useEffect(() => {
    setPage(1);
  }, [query]);

  useEffect(() => {
    const fetch = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      try {
        setLoading(true);
        setError(false);
        const res = await multiSearch(query, page);
        setResults(res.data.results || []);
        setTotalPages(Math.min(res.data.total_pages || 1, 500));
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [query, page, reloadKey]);

  const titles = results.filter((r) => r.media_type === 'movie' || r.media_type === 'tv');
  const people = results.filter((r) => r.media_type === 'person');

  return (
    <MainLayout>
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">Search Results for "{query}"</h2>

        {error ? (
          <ErrorState message="Search failed." onRetry={() => setReloadKey((k) => k + 1)} />
        ) : (
          <>
            {people.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-3">People</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {people.map((p) => (
                    <Link key={p.id} to={`/actor/${p.id}`} className="card overflow-hidden block hover:opacity-80">
                      {p.profile_path ? (
                        <img src={`${TMDB_IMAGE_BASE_URL}${p.profile_path}`} alt={p.name} className="w-full h-48 object-cover" />
                      ) : (
                        <div className="w-full h-48 flex items-center justify-center bg-gray-200 dark:bg-dark-border text-gray-600 dark:text-gray-300">
                          No Image
                        </div>
                      )}
                      <div className="p-2">
                        <p className="text-sm font-semibold">{p.name}</p>
                        <p className="text-xs text-gray-500">{p.known_for_department}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {(loading || titles.length > 0 || people.length === 0) && (
              <MovieGrid movies={titles} isLoading={loading} />
            )}

            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(p) => {
                  setPage(p);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default Search;
