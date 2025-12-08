import { create } from 'zustand';

/**
 * Theme Store - Manages dark/light mode
 * Stores preference in localStorage
 */
export const useThemeStore = create((set) => ({
  isDark: localStorage.getItem('theme') === 'dark' || false,
  
  toggleTheme: () =>
    set((state) => {
      const newIsDark = !state.isDark;
      localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
      
      // Apply theme to document root
      if (newIsDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      return { isDark: newIsDark };
    }),
    
  initializeTheme: () =>
    set(() => {
      const isDark = localStorage.getItem('theme') === 'dark';
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { isDark };
    }),
}));
