import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import Watchlist from './Watchlist';
import { useWatchlistStore } from '../store/watchlistStore';

const movie = { id: 7, title: 'Heat', poster_path: null, vote_average: 8, release_date: '1995-12-15', overview: 'Cops and robbers' };

beforeEach(() => useWatchlistStore.setState({ items: [] }));

describe('WatchlistButton on a card', () => {
  it('toggles without navigating and updates the label', async () => {
    render(
      <MemoryRouter>
        <MovieCard movie={movie} />
      </MemoryRouter>
    );
    const btn = screen.getByRole('button', { name: 'Add to watchlist' });
    await userEvent.click(btn);
    expect(screen.getByRole('button', { name: 'Remove from watchlist' })).toHaveAttribute('aria-pressed', 'true');
    expect(useWatchlistStore.getState().items).toHaveLength(1);
  });
});

describe('Watchlist page', () => {
  it('shows the empty state', () => {
    render(
      <MemoryRouter>
        <Watchlist />
      </MemoryRouter>
    );
    expect(screen.getByText('Your watchlist is empty')).toBeInTheDocument();
  });

  it('lists saved items', () => {
    useWatchlistStore.setState({
      items: [{ key: 'movie-7', id: 7, type: 'movie', title: 'Heat', poster_path: null, vote_average: 8, date: '1995-12-15', overview: '' }],
    });
    render(
      <MemoryRouter>
        <Watchlist />
      </MemoryRouter>
    );
    expect(screen.getByText('Heat')).toBeInTheDocument();
    expect(screen.queryByText('Your watchlist is empty')).not.toBeInTheDocument();
  });
});
