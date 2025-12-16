import { create } from 'zustand';
import { persist } from 'zustand/middleware';


const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      
      
      setTheme: (newTheme) => set({ theme: newTheme }),
      toggleTheme: () => set((state) => ({ 
        theme: state.theme === 'dark' ? 'light' : 'dark' 
      })),
    }),
    {
      name: 'theme-storage', 
    }
  )
);

export default useThemeStore;
