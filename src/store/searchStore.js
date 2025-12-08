import { create } from 'zustand';

/**
 * Search Store - Manages global search state
 * Stores search query and recent searches
 */
export const useSearchStore = create((set) => ({
  searchQuery: '',
  recentSearches: JSON.parse(localStorage.getItem('recentSearches')) || [],
  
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
