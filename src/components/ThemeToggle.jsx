import React from 'react';
import useThemeStore from '../stores/themeStore';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className={`fixed top-6 right-6 z-50 p-4 rounded-full shadow-2xl
                 transform transition-all duration-300 hover:scale-110 active:scale-95
                 ${isDark 
                   ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' 
                   : 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white'}`}
      aria-label="Toggle theme"
    >
      <span className="text-2xl">
        {isDark ? '☀️' : '🌙'}
      </span>
    </button>
  );
};

export default ThemeToggle;
