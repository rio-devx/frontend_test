import React, { useState } from 'react';
import useTodoStore from '../stores/todoStore';

const TodoDemo = () => {
  const { 
    todos, 
    filter, 
    addTodo, 
    toggleTodo, 
    deleteTodo, 
    setFilter, 
    clearCompleted,
    getFilteredTodos,
    getStats
  } = useTodoStore();
  
  const [inputValue, setInputValue] = useState('');
  const filteredTodos = getFilteredTodos();
  const stats = getStats();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-6 rounded-2xl shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-3xl">✅</span> Todo Store (DevTools)
      </h2>

      {/* Stats Bar */}
      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-white/80 text-xs uppercase tracking-wider">Total</p>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="text-center">
          <p className="text-white/80 text-xs uppercase tracking-wider">Active</p>
          <p className="text-2xl font-bold text-yellow-300">{stats.active}</p>
        </div>
        <div className="text-center">
          <p className="text-white/80 text-xs uppercase tracking-wider">Done</p>
          <p className="text-2xl font-bold text-green-300">{stats.completed}</p>
        </div>
      </div>

      {/* Add Todo Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-4 py-3 rounded-lg bg-white/90 backdrop-blur-sm
                       focus:outline-none focus:ring-2 focus:ring-white/50
                       placeholder-gray-500 text-gray-800 font-medium"
          />
          <button
            type="submit"
            className="bg-white text-emerald-600 font-semibold px-6 py-3 rounded-lg
                       hover:bg-emerald-100 active:scale-95 transform transition-all duration-200
                       shadow-lg hover:shadow-xl"
          >
            ➕ Add
          </button>
        </div>
      </form>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all duration-200
                       ${filter === f 
                         ? 'bg-white text-emerald-600 shadow-lg' 
                         : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 max-h-64 overflow-y-auto custom-scrollbar mb-4">
        {filteredTodos.length === 0 ? (
          <p className="text-white/60 text-center py-8">
            {filter === 'all' ? 'No todos yet. Add one above!' : `No ${filter} todos.`}
          </p>
        ) : (
          <div className="space-y-2">
            {filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className="bg-white/30 backdrop-blur-md p-3 rounded-lg flex items-center gap-3
                           hover:bg-white/40 transition-all duration-200 group"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 rounded cursor-pointer accent-emerald-600"
                />
                <span className={`flex-1 text-white font-medium ${todo.completed ? 'line-through opacity-60' : ''}`}>
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100
                             hover:bg-red-600 active:scale-90 transform transition-all duration-200 text-sm"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clear Completed Button */}
      {stats.completed > 0 && (
        <button
          onClick={clearCompleted}
          className="w-full bg-red-500 text-white font-semibold py-2 px-4 rounded-lg
                     hover:bg-red-600 active:scale-95 transform transition-all duration-200
                     shadow-lg hover:shadow-xl"
        >
          🗑️ Clear Completed ({stats.completed})
        </button>
      )}
    </div>
  );
};

export default TodoDemo;
