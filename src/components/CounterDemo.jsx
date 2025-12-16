import React from 'react';
import useCounterStore from '../stores/counterStore';

const CounterDemo = () => {
  const { count, increment, decrement, incrementBy, reset, getDoubleCount } = useCounterStore();

  return (
    <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-2xl shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-3xl">🔢</span> Counter Store
      </h2>
      
      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-4">
        <div className="text-center mb-4">
          <p className="text-white/80 text-sm uppercase tracking-wider mb-2">Current Count</p>
          <p className="text-6xl font-bold text-white animate-pulse">{count}</p>
          <p className="text-white/60 text-sm mt-2">Double: {getDoubleCount()}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={increment}
          className="bg-white text-purple-600 font-semibold py-3 px-4 rounded-lg
                     hover:bg-purple-100 active:scale-95 transform transition-all duration-200
                     shadow-lg hover:shadow-xl"
        >
          ➕ Increment
        </button>
        
        <button
          onClick={decrement}
          className="bg-white text-pink-600 font-semibold py-3 px-4 rounded-lg
                     hover:bg-pink-100 active:scale-95 transform transition-all duration-200
                     shadow-lg hover:shadow-xl"
        >
          ➖ Decrement
        </button>
        
        <button
          onClick={() => incrementBy(5)}
          className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-semibold py-3 px-4 rounded-lg
                     hover:from-yellow-500 hover:to-orange-500 active:scale-95 transform transition-all duration-200
                     shadow-lg hover:shadow-xl"
        >
          ⚡ +5
        </button>
        
        <button
          onClick={reset}
          className="bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold py-3 px-4 rounded-lg
                     hover:from-red-600 hover:to-red-700 active:scale-95 transform transition-all duration-200
                     shadow-lg hover:shadow-xl"
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
};

export default CounterDemo;
