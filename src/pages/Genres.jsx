import React, { useEffect, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import ErrorState from '../components/ErrorState';
import MovieGrid from '../components/MovieGrid';
import { getMovieGenres, discoverMovies } from '../api/tmdbApi';
import { usePageTitle } from '../hooks/usePageTitle';

const Genres = () => {
  usePageTitle('Genres');
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getMovieGenres();
        setGenres(res.data.genres);
      } catch (err) {
        console.error(err);
        setError(true);
      }
    };
    fetch();
  }, []);

  const handleBrowseGenre = async (genreId) => {
    try {
      setLoading(true);
      setError(false);
      setSelected(genreId);
      const res = await discoverMovies({ with_genres: genreId }, 1);
      setMovies(res.data.results);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">Browse by Genre</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {genres.map((g) => (
            <button key={g.id} onClick={() => handleBrowseGenre(g.id)} className={`card p-3 text-sm text-left ${selected === g.id ? 'ring-2 ring-primary' : ''}`}>
              {g.name}
            </button>
          ))}
        </div>

        <div>
          <h3 className="text-2xl font-semibold">Movies in selected genre</h3>
          {error ? <ErrorState message="Could not load genres or movies." /> : selected === null ? <p className="text-gray-600 dark:text-gray-400 py-6">Pick a genre above to see its movies.</p> : <MovieGrid movies={movies} isLoading={loading} />}
        </div>
      </div>
    </MainLayout>
  );
};

export default Genres;
