import { create } from 'zustand';

// Initialise from localStorage or system preference
const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark';
  const saved = localStorage.getItem('mcc-theme');
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyTheme = (theme) => {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  localStorage.setItem('mcc-theme', theme);
};

// Apply on load immediately
applyTheme(getInitialTheme());

export const useThemeStore = create((set) => ({
  theme: getInitialTheme(),

  toggleTheme: () => set((state) => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    return { theme: next };
  }),

  setTheme: (theme) => {
    applyTheme(theme);
    set({ theme });
  },
}));
