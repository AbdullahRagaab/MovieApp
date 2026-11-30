import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';

vi.mock('../api/tmdbApi', () => ({
  discoverMovies: vi.fn(),
  getMovieGenres: vi.fn(),
}));

import Movies from './Movies';
import { discoverMovies, getMovieGenres } from '../api/tmdbApi';

const Where = () => {
  const l = useLocation();
  return <div data-testid="loc">{l.search}</div>;
};

const setup = (url = '/movies') =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Movies />
      <Where />
    </MemoryRouter>
  );

beforeEach(() => {
  vi.clearAllMocks();
  getMovieGenres.mockResolvedValue({ data: { genres: [{ id: 28, name: 'Action' }, { id: 35, name: 'Comedy' }] } });
  discoverMovies.mockResolvedValue({
    data: { results: [{ id: 1, title: 'Alien', vote_average: 8, release_date: '1979-01-01', overview: '' }], total_pages: 5 },
  });
});

describe('Movies page URL state', () => {
  it('loads filters from the URL', async () => {
    setup('/movies?genres=28&year=2020&page=2');
    await waitFor(() => expect(discoverMovies).toHaveBeenCalled());
    const last = discoverMovies.mock.calls.at(-1);
    expect(JSON.stringify(last)).toContain('28');
    expect(JSON.stringify(last)).toContain('2020');
    expect(await screen.findByText('Alien')).toBeInTheDocument();
  });

  it('writes a clicked genre to the URL', async () => {
    setup();
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Action' }));
    await waitFor(() => expect(screen.getByTestId('loc').textContent).toContain('genres=28'));
  });

  it('shows an error state with retry when the API fails', async () => {
    discoverMovies.mockRejectedValueOnce(new Error('boom'));
    setup();
    expect(await screen.findByRole('button', { name: /try again|retry/i })).toBeInTheDocument();
  });
});

describe('Movies page paging', () => {
  it('resets to page 1 when a filter changes', async () => {
    setup('/movies?page=3');
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Comedy' }));
    await waitFor(() => {
      const s = screen.getByTestId('loc').textContent;
      expect(s).toContain('genres=35');
      expect(s).not.toContain('page=');
    });
  });
});
