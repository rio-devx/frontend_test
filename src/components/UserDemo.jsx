import React, { useEffect } from 'react';
import useUserStore from '../stores/userStore';

const UserDemo = () => {
  const { users, loading, error, fetchUsers, removeUser, clearUsers } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-6 rounded-2xl shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-3xl">👥</span> User Store (Async)
      </h2>

      <div className="mb-4 flex gap-3">
        <button
          onClick={fetchUsers}
          disabled={loading}
          className="flex-1 bg-white text-blue-600 font-semibold py-3 px-4 rounded-lg
                     hover:bg-blue-50 active:scale-95 transform transition-all duration-200
                     shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '⏳ Loading...' : '📥 Fetch Users'}
        </button>
        
        <button
          onClick={clearUsers}
          disabled={users.length === 0}
          className="bg-red-500 text-white font-semibold py-3 px-4 rounded-lg
                     hover:bg-red-600 active:scale-95 transform transition-all duration-200
                     shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          🗑️ Clear
        </button>
      </div>

      {error && (
        <div className="bg-red-500/20 backdrop-blur-sm border-2 border-red-300 text-white p-4 rounded-lg mb-4">
          ⚠️ Error: {error}
        </div>
      )}

      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 max-h-64 overflow-y-auto custom-scrollbar">
        {users.length === 0 ? (
          <p className="text-white/60 text-center py-8">No users loaded. Click "Fetch Users" to load data.</p>
        ) : (
          <div className="space-y-2">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white/30 backdrop-blur-md p-3 rounded-lg flex justify-between items-center
                           hover:bg-white/40 transition-all duration-200 group"
              >
                <div>
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="text-sm text-white/70">{user.email}</p>
                </div>
                <button
                  onClick={() => removeUser(user.id)}
                  className="bg-red-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100
                             hover:bg-red-600 active:scale-90 transform transition-all duration-200"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDemo;
