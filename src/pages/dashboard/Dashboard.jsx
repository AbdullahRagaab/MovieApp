import React, { useEffect, useState } from 'react';
import MainLayout from '../../layouts/MainLayout';
import ErrorState from '../../components/ErrorState';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { getPopularMovies, getTopRatedMovies, getMovieGenres } from '../../api/tmdbApi';
import { usePageTitle } from '../../hooks/usePageTitle';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  usePageTitle('Dashboard');
  const [genreCounts, setGenreCounts] = useState({});
  const [topRatedSummary, setTopRatedSummary] = useState([]);
  const [moviesByYear, setMoviesByYear] = useState({});
  const [, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [genreNames, setGenreNames] = useState({});
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        setLoading(true);
        setError(false);
        // Fetch some popular movies and top-rated movies to build example charts
        const [popularRes, topRes, genresRes] = await Promise.all([
          getPopularMovies(1),
          getTopRatedMovies(1),
          getMovieGenres(),
        ]);

        const genresMap = {};
        genresRes.data.genres.forEach(g => (genresMap[g.id] = g.name));
        setGenreNames(genresMap);

        // Most popular genres (count occurrences in popular list)
        const counts = {};
        popularRes.data.results.forEach(m => {
          (m.genre_ids || []).forEach(id => {
            counts[id] = (counts[id] || 0) + 1;
          });
        });
        setGenreCounts(counts);

        // Top-rated movies summary (title + rating)
        setTopRatedSummary(topRes.data.results.slice(0, 8).map(m => ({ title: m.title, rating: m.vote_average })));

        // Movies by year (from popular list)
        const years = {};
        popularRes.data.results.forEach(m => {
          const y = (m.release_date || '').split('-')[0] || 'Unknown';
          years[y] = (years[y] || 0) + 1;
        });
        setMoviesByYear(years);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCharts();
  }, [reloadKey]);

  const genreLabels = Object.keys(genreCounts).map(id => genreNames[id] || id);
  const genreData = Object.values(genreCounts);

  const years = Object.keys(moviesByYear).sort();
  const yearsData = years.map(y => moviesByYear[y]);

  const barData = {
    labels: years,
    datasets: [
      {
        label: 'Movies by Year',
        data: yearsData,
        backgroundColor: 'rgba(255,107,107,0.7)'
      }
    ]
  };

  const pieData = {
    labels: genreLabels,
    datasets: [
      {
        label: 'Popular Genres',
        data: genreData,
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
      }
    ]
  };

  const lineData = {
    labels: topRatedSummary.map(t => t.title),
    datasets: [
      {
        label: 'Rating',
        data: topRatedSummary.map(t => t.rating),
        borderColor: 'rgba(75,192,192,1)',
        backgroundColor: 'rgba(75,192,192,0.2)'
      }
    ]
  };

  if (error) {
    return (
      <MainLayout>
        <ErrorState message="Could not load the charts." onRetry={() => setReloadKey((k) => k + 1)} />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <h2 className="text-3xl font-bold">Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-4">
            <h3 className="font-semibold mb-4">Release years of the 20 most popular movies</h3>
            <Bar data={barData} />
          </div>

          <div className="card p-4">
            <h3 className="font-semibold mb-4">Genres of the 20 most popular movies</h3>
            <Pie data={pieData} />
          </div>

          <div className="card p-4 md:col-span-2">
            <h3 className="font-semibold mb-4">Top rated movies</h3>
            <Line data={lineData} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
