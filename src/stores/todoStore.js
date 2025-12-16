import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

 
 
const useTodoStore = create(
  devtools(
    (set, get) => ({
      todos: [
        { id: 1, text: 'Learn Zustand', completed: true },
        { id: 2, text: 'Build awesome app', completed: false },
      ],
      filter: 'all', 
      
      
      addTodo: (text) => set((state) => ({
        todos: [
          ...state.todos,
          { id: Date.now(), text, completed: false }
        ]
      }), false, 'addTodo'),
      
      toggleTodo: (id) => set((state) => ({
        todos: state.todos.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      }), false, 'toggleTodo'),
      
      deleteTodo: (id) => set((state) => ({
        todos: state.todos.filter(todo => todo.id !== id)
      }), false, 'deleteTodo'),
      
      setFilter: (filter) => set({ filter }, false, 'setFilter'),
      
      clearCompleted: () => set((state) => ({
        todos: state.todos.filter(todo => !todo.completed)
      }), false, 'clearCompleted'),
      
      // Selectors (computed values)
      getFilteredTodos: () => {
        const { todos, filter } = get();
        if (filter === 'active') return todos.filter(t => !t.completed);
        if (filter === 'completed') return todos.filter(t => t.completed);
        return todos;
      },
      
      getStats: () => {
        const todos = get().todos;
        return {
          total: todos.length,
          completed: todos.filter(t => t.completed).length,
          active: todos.filter(t => !t.completed).length,
        };
      },
    }),
    { name: 'TodoStore' }
  )
);

export default useTodoStore;
