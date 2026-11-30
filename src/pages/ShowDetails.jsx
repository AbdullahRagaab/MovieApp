import React, { useEffect, useState } from 'react';
import TrailerButton from '../components/TrailerButton';
import WatchlistButton from '../components/WatchlistButton';
import { usePageTitle } from '../hooks/usePageTitle';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ErrorState from '../components/ErrorState';
import { getShowDetails } from '../api/tmdbApi';
import { TMDB_IMAGE_BASE_URL } from '../constants/api';

const ShowDetails = () => {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  usePageTitle(show?.name);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        setError(false);
        setShow(null);
        const res = await getShowDetails(id);
        setShow(res.data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, reloadKey]);

  if (error) {
    return (
      <MainLayout>
        <ErrorState message="Could not load this show." onRetry={() => setReloadKey((k) => k + 1)} />
      </MainLayout>
    );
  }

  if (loading || !show) {
    return (
      <MainLayout>
        <div className="shimmer h-96 rounded-lg" />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <img src={`${TMDB_IMAGE_BASE_URL}${show.poster_path}`} alt={show.name} className="w-full rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">{show.name}</h1>
          <div className="mb-4 flex flex-wrap gap-3">
            <TrailerButton videos={show.videos} title={show.name} />
            <WatchlistButton movie={show} isTv variant="full" />
          </div>
          <p className="text-gray-500 mb-4">{show.tagline}</p>

          <h3 className="font-semibold text-lg mb-2">Overview</h3>
          <p className="text-gray-700 mb-6">{show.overview}</p>

          <h3 className="font-semibold text-lg mb-2">Seasons</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {show.seasons?.map((s) => (
              <div key={s.id} className="card p-2">
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-gray-500">Episodes: {s.episode_count}</p>
              </div>
            ))}
          </div>

          <h3 className="font-semibold text-lg mb-2">Cast</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {show.credits?.cast?.slice(0, 8).map((c) => (
              <Link key={c.credit_id || c.id} to={`/actor/${c.id}`} className="text-center block hover:opacity-80">
                <img src={c.profile_path ? `${TMDB_IMAGE_BASE_URL}${c.profile_path}` : ''} alt={c.name} className="w-full h-40 object-cover rounded-lg mb-2" />
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="text-xs text-gray-500">as {c.character}</p>
              </Link>
            ))}
          </div>

          <h3 className="font-semibold text-lg mb-2">Similar Shows</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {show.similar?.results?.slice(0, 8).map((m) => (
              <Link key={m.id} to={`/show/${m.id}`} className="card p-2 block">
                <img src={`${TMDB_IMAGE_BASE_URL}${m.poster_path}`} alt={m.name} className="w-full h-48 object-cover rounded" />
                <p className="mt-2 text-sm font-semibold">{m.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ShowDetails;
