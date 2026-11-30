import React, { useEffect, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import ErrorState from '../components/ErrorState';
import MovieGrid from '../components/MovieGrid';
import { getPopularShows, getTopRatedShows, getShowsAiringToday } from '../api/tmdbApi';
import { usePageTitle } from '../hooks/usePageTitle';

const Shows = () => {
  usePageTitle('TV Shows');
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [airing, setAiring] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        setError(false);
        const [p, t, a] = await Promise.all([
          getPopularShows(1),
          getTopRatedShows(1),
          getShowsAiringToday(1),
        ]);
        setPopular(p.data.results);
        setTopRated(t.data.results);
        setAiring(a.data.results);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [reloadKey]);

  if (error) {
    return (
      <MainLayout>
        <ErrorState message="Could not load TV shows." onRetry={() => setReloadKey((k) => k + 1)} />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-10">
        <div>
          <h2 className="text-3xl font-bold mb-4">Popular TV Shows</h2>
          <MovieGrid movies={popular} isShow={true} isLoading={loading} />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Top Rated TV Shows</h2>
          <MovieGrid movies={topRated} isShow={true} isLoading={loading} />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Airing Today</h2>
          <MovieGrid movies={airing} isShow={true} isLoading={loading} />
        </div>
      </div>
    </MainLayout>
  );
};

export default Shows;
