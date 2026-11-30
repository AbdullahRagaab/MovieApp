import { create } from 'zustand';

export const WATCHLIST_KEY = 'filmorama-watchlist';

/** Items are stored as { key, id, type, title, poster_path, vote_average, date, overview } */
export const makeKey = (type, id) => `${type}-${id}`;

export const loadWatchlist = () => {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data)
      ? data.filter((i) => i && typeof i.key === 'string' && i.id != null)
      : [];
  } catch {
    return [];
  }
};

const save = (items) => {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(items));
  } catch {
    // storage full or blocked: the list still works for this session
  }
};

/** Convert a TMDB movie or show object into the small record we store. */
export const toItem = (movie, isTv) => {
  const type = isTv ? 'tv' : 'movie';
  return {
    key: makeKey(type, movie.id),
    id: movie.id,
    type,
    title: movie.title || movie.name || '',
    poster_path: movie.poster_path || null,
    vote_average: movie.vote_average ?? null,
    date: movie.release_date || movie.first_air_date || '',
    overview: movie.overview || '',
  };
};

export const useWatchlistStore = create((set, get) => ({
  items: loadWatchlist(),
  has: (key) => get().items.some((i) => i.key === key),
  toggle: (item) =>
    set((state) => {
      const items = state.items.some((i) => i.key === item.key)
        ? state.items.filter((i) => i.key !== item.key)
        : [item, ...state.items];
      save(items);
      return { items };
    }),
  clear: () => {
    save([]);
    set({ items: [] });
  },
}));
