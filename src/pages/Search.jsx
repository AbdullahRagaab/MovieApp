import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import MovieGrid from '../components/MovieGrid';
import { multiSearch } from '../api/tmdbApi';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Search = () => {
  const query = useQuery().get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      if (!query.trim()) return;
      try {
        setLoading(true);
        const res = await multiSearch(query, 1);
        setResults(res.data.results || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [query]);

  return (
    <MainLayout>
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">Search Results for "{query}"</h2>

        {/* Filter results by media_type */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-3">
            {/* Map movies and shows together into MovieGrid - MovieGrid expects movie objects with id, poster_path, overview */}
            <MovieGrid movies={results.filter(r => r.media_type === 'movie' || r.media_type === 'tv')} isLoading={loading} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Search;
