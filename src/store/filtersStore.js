import { create } from 'zustand';

/**
 * Filters Store - Manages movie/show filters
 * Stores selected genres, ratings, years, and sort options
 */
export const useFiltersStore = create((set) => ({
  selectedGenres: [],
  selectedRating: null,
  selectedYear: null,
  sortBy: 'popularity.desc',
  currentPage: 1,
  
  setSelectedGenres: (genres) => set({ selectedGenres: genres }),
  
  setSelectedRating: (rating) => set({ selectedRating: rating }),
  
  setSelectedYear: (year) => set({ selectedYear: year }),
  
  setSortBy: (sort) => set({ sortBy: sort }),
  
  setCurrentPage: (page) => set({ currentPage: page }),
  
  resetFilters: () =>
    set({
      selectedGenres: [],
      selectedRating: null,
      selectedYear: null,
      sortBy: 'popularity.desc',
      currentPage: 1,
    }),
}));
