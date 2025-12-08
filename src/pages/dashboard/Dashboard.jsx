import React, { useEffect, useState } from 'react';
import MainLayout from '../../layouts/MainLayout';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { getPopularMovies, getTopRatedMovies, getMovieGenres } from '../../api/tmdbApi';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const [genreCounts, setGenreCounts] = useState({});
  const [topRatedSummary, setTopRatedSummary] = useState([]);
  const [moviesByYear, setMoviesByYear] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        setLoading(true);
        // Fetch some popular movies and top-rated movies to build example charts
        const [popularRes, topRes, genresRes] = await Promise.all([
          getPopularMovies(1),
          getTopRatedMovies(1),
          getMovieGenres(),
        ]);

        const genresMap = {};
        genresRes.data.genres.forEach(g => (genresMap[g.id] = g.name));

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
      } finally {
        setLoading(false);
      }
    };

    fetchCharts();
  }, []);

  const genreLabels = Object.keys(genreCounts).map(id => id);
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
        label: 'Top-rated (sample)',
        data: topRatedSummary.map(t => t.rating),
        borderColor: 'rgba(75,192,192,1)',
        backgroundColor: 'rgba(75,192,192,0.2)'
      }
    ]
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <h2 className="text-3xl font-bold">Dashboard (Charts)</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-4">
            <h3 className="font-semibold mb-4">Movies by Year</h3>
            <Bar data={barData} />
          </div>

          <div className="card p-4">
            <h3 className="font-semibold mb-4">Most Popular Genres (sample)</h3>
            <Pie data={pieData} />
          </div>

          <div className="card p-4 md:col-span-2">
            <h3 className="font-semibold mb-4">Top Rated Movies (sample)</h3>
            <Line data={lineData} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Dashboard;
