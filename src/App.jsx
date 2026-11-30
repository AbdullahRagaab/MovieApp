import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

// Lazy load pages to improve initial load
const Home = lazy(() => import('./pages/Home'));
const Movies = lazy(() => import('./pages/Movies'));
const Shows = lazy(() => import('./pages/Shows'));
const MovieDetails = lazy(() => import('./pages/MovieDetails'));
const ShowDetails = lazy(() => import('./pages/ShowDetails'));
const Actor = lazy(() => import('./pages/Actor'));
const Search = lazy(() => import('./pages/Search'));
const Genres = lazy(() => import('./pages/Genres'));
const Watchlist = lazy(() => import('./pages/Watchlist'));
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard'));

const App = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/shows/:id" element={<ShowDetails />} />
        <Route path="/show/:id" element={<ShowDetails />} />
        <Route path="/actor/:id" element={<Actor />} />
        <Route path="/search" element={<Search />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<MainLayout><div className="py-32 text-center"><h2 className="text-3xl font-bold">404 - Page Not Found</h2></div></MainLayout>} />
      </Routes>
    </Suspense>
  );
};

export default App;
