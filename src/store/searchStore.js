import { create } from 'zustand';

/**
 * Search Store - Manages global search state
 * Stores search query and recent searches
 */
const loadRecent = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('recentSearches'));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const useSearchStore = create((set) => ({
  searchQuery: '',
  recentSearches: loadRecent(),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  addRecentSearch: (query) =>
    set((state) => {
      if (!query.trim()) return state;
      
      const filtered = state.recentSearches.filter(s => s !== query);
      const updated = [query, ...filtered].slice(0, 10);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      
      return { recentSearches: updated };
    }),
    
  clearRecentSearches: () => {
    localStorage.removeItem('recentSearches');
    set({ recentSearches: [] });
  },
}));
