import React, { useEffect, useState } from 'react';
import TrailerButton from '../components/TrailerButton';
import WatchlistButton from '../components/WatchlistButton';
import { usePageTitle } from '../hooks/usePageTitle';
import { useParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ErrorState from '../components/ErrorState';
import { getMovieDetails } from '../api/tmdbApi';
import { TMDB_IMAGE_BASE_URL } from '../constants/api';
import { formatRuntime, getRatingColor } from '../utils/helpers';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  usePageTitle(movie?.title);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        setError(false);
        setMovie(null);
        const res = await getMovieDetails(id);
        setMovie(res.data);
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
        <ErrorState message="Could not load this movie." onRetry={() => setReloadKey((k) => k + 1)} />
      </MainLayout>
    );
  }

  if (loading || !movie) {
    return (
      <MainLayout>
        <div className="shimmer h-96 rounded-lg" />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-1">
          <img
            src={`${TMDB_IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-lg"
          />
        </div>
        <div className="col-span-2">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-500 mb-4">{movie.tagline}</p>
          <div className="mb-4 flex flex-wrap gap-3">
            <TrailerButton videos={movie.videos} title={movie.title} />
            <WatchlistButton movie={movie} variant="full" />
          </div>

          <div className="flex gap-4 items-center mb-4">
            <div className={`text-xl font-bold ${getRatingColor(movie.vote_average)}`}>
              {movie.vote_average.toFixed(1)}/10
            </div>
            <div className="text-sm text-gray-600">{formatRuntime(movie.runtime)}</div>
            <div className="text-sm text-gray-600">{movie.release_date}</div>
          </div>

          <h3 className="font-semibold text-lg mb-2">Overview</h3>
          <p className="text-gray-700 mb-6">{movie.overview}</p>

          <h3 className="font-semibold text-lg mb-2">Cast</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {movie.credits?.cast?.slice(0, 8).map((c) => (
              <Link key={c.credit_id || c.id} to={`/actor/${c.id}`} className="text-center block hover:opacity-80">
                <img
                  src={c.profile_path ? `${TMDB_IMAGE_BASE_URL}${c.profile_path}` : ''}
                  alt={c.name}
                  className="w-full h-40 object-cover rounded-lg mb-2"
                />
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="text-xs text-gray-500">as {c.character}</p>
              </Link>
            ))}
          </div>

          <h3 className="font-semibold text-lg mb-2">Similar Movies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {movie.similar?.results?.slice(0, 8).map((m) => (
              <Link key={m.id} to={`/movie/${m.id}`} className="card p-2 block">
                <img src={`${TMDB_IMAGE_BASE_URL}${m.poster_path}`} alt={m.title} className="w-full h-48 object-cover rounded" />
                <p className="mt-2 text-sm font-semibold">{m.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default MovieDetails;
