import { describe, it, expect, beforeEach } from 'vitest';
import { useWatchlistStore, loadWatchlist, toItem, WATCHLIST_KEY } from './watchlistStore';

const movie = { id: 1, title: 'Alien', poster_path: '/a.jpg', vote_average: 8.1, release_date: '1979-05-25', overview: 'x' };
const show = { id: 1, name: 'Dark', poster_path: '/d.jpg', vote_average: 8.7, first_air_date: '2017-12-01' };

beforeEach(() => useWatchlistStore.setState({ items: [] }));

describe('toItem', () => {
  it('keeps movies and shows with the same id apart', () => {
    expect(toItem(movie, false).key).toBe('movie-1');
    expect(toItem(show, true).key).toBe('tv-1');
    expect(toItem(show, true).title).toBe('Dark');
  });
});

describe('watchlist store', () => {
  it('adds, then removes on a second toggle', () => {
    const item = toItem(movie, false);
    useWatchlistStore.getState().toggle(item);
    expect(useWatchlistStore.getState().items).toHaveLength(1);
    useWatchlistStore.getState().toggle(item);
    expect(useWatchlistStore.getState().items).toHaveLength(0);
  });

  it('saves to localStorage', () => {
    useWatchlistStore.getState().toggle(toItem(movie, false));
    expect(JSON.parse(localStorage.getItem(WATCHLIST_KEY))).toHaveLength(1);
    expect(loadWatchlist()[0].title).toBe('Alien');
  });

  it('survives corrupt storage', () => {
    localStorage.setItem(WATCHLIST_KEY, '{not json');
    expect(loadWatchlist()).toEqual([]);
    localStorage.setItem(WATCHLIST_KEY, '{"a":1}');
    expect(loadWatchlist()).toEqual([]);
  });

  it('clear empties the list', () => {
    useWatchlistStore.getState().toggle(toItem(movie, false));
    useWatchlistStore.getState().clear();
    expect(useWatchlistStore.getState().items).toEqual([]);
    expect(loadWatchlist()).toEqual([]);
  });
});
