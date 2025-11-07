import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      username: '',
      isDarkMode: false,
      setUsername: (username) => set({ username }),
      setIsDarkMode: (isDarkMode) => set({ isDarkMode }),
      logout: () => set({ username: '' }),
    }),
    {
      name: 'dashboard-storage',
    }
  )
);
export default useStore;
