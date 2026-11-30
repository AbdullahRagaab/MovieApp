import React, { useEffect, useState } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ErrorState from '../components/ErrorState';
import { getActorDetails } from '../api/tmdbApi';
import { TMDB_IMAGE_BASE_URL } from '../constants/api';

const Actor = () => {
  const { id } = useParams();
  const [actor, setActor] = useState(null);
  usePageTitle(actor?.name);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        setError(false);
        setActor(null);
        const res = await getActorDetails(id);
        setActor(res.data);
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
        <ErrorState message="Could not load this person." onRetry={() => setReloadKey((k) => k + 1)} />
      </MainLayout>
    );
  }

  if (loading || !actor) {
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
          <img src={actor.profile_path ? `${TMDB_IMAGE_BASE_URL}${actor.profile_path}` : ''} alt={actor.name} className="w-full rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">{actor.name}</h1>
          <p className="text-gray-600 mb-4">Born: {actor.birthday || 'N/A'} in {actor.place_of_birth || 'Unknown'}</p>

          <h3 className="font-semibold text-lg mb-2">Biography</h3>
          <p className="text-gray-700 mb-6">{actor.biography || 'No biography available.'}</p>

          <h3 className="font-semibold text-lg mb-2">Known For</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {actor.movie_credits?.cast?.slice(0, 8).map((m) => (
              <Link key={m.id} to={`/movie/${m.id}`} className="card overflow-hidden">
                <img src={m.poster_path ? `${TMDB_IMAGE_BASE_URL}${m.poster_path}` : ''} alt={m.title || m.name} className="w-full h-48 object-cover" />
                <div className="p-2">
                  <p className="text-sm font-semibold">{m.title || m.name}</p>
                  <p className="text-xs text-gray-500">{m.character}</p>
                </div>
              </Link>
            ))}
          </div>

          <h3 className="font-semibold text-lg mt-6 mb-2">Images</h3>
          <div className="grid grid-cols-3 gap-2">
            {actor.images?.profiles?.slice(0, 9).map((img) => (
              <img key={img.file_path} src={`${TMDB_IMAGE_BASE_URL}${img.file_path}`} alt={actor.name} className="w-full h-40 object-cover rounded" />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Actor;
