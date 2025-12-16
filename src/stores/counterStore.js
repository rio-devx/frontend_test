import { create } from 'zustand';

 
const useCounterStore = create((set, get) => ({
  count: 0,
  
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  incrementBy: (amount) => set((state) => ({ count: state.count + amount })),
  reset: () => set({ count: 0 }),
  
  
  getDoubleCount: () => get().count * 2,
}));

export default useCounterStore;
