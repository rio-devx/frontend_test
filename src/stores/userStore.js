import { create } from 'zustand';
import axios from 'axios';


const useUserStore = create((set) => ({
  users: [],
  loading: false,
  error: null,
  
  
  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      if (!response.data) throw new Error('Failed to fetch users');
      const data = response.data;
      set({ users: data.slice(0, 5), loading: false }); 
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
  

  addUser: (user) => set((state) => ({ 
    users: [...state.users, { ...user, id: Date.now() }] 
  })),
  
  removeUser: (userId) => set((state) => ({ 
    users: state.users.filter(user => user.id !== userId) 
  })),

  
  clearUsers: () => set({ users: [], error: null }),
}));

export default useUserStore;
