
import React, { useState } from 'react';
import { Post, SiteSettings, MediaType } from '../types';
import PostCard from './PostCard';

interface UserPanelProps {
  posts: Post[];
  settings: SiteSettings;
  onLogin: (password: string) => Promise<boolean>;
}

const UserPanel: React.FC<UserPanelProps> = ({ posts, settings, onLogin }) => {
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await onLogin(password);
    if (!success) {
      setError('Invalid admin password. Access denied.');
      setPassword('');
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Navigation */}
      <nav 
        className="w-full h-16 flex items-center justify-between px-4 md:px-8 sticky top-0 z-50 shadow-md"
        style={{ backgroundColor: settings.theme.primaryColor, color: '#fff' }}
      >
        <h1 className="text-xl font-bold italic tracking-wider">{settings.theme.navTitle}</h1>
        <button 
          onClick={() => setShowLogin(!showLogin)}
          className="bg-white/20 hover:bg-white/30 px-4 py-1 rounded-full text-sm font-medium transition-colors"
        >
          {showLogin ? 'Close' : 'Admin Login'}
        </button>
      </nav>

      {/* Main Content */}
      <main className="w-full max-w-2xl px-4 py-6">
        {/* Admin Login Overlay / Section */}
        {showLogin && (
          <div className="mb-8 p-6 rounded-xl shadow-lg border animate-in fade-in slide-in-from-top-4 duration-300" style={{ backgroundColor: settings.theme.cardColor }}>
            <h2 className="text-xl font-semibold mb-4 text-center">Admin Access</h2>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <input 
                type="password" 
                placeholder="Enter admin password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              <button 
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-all shadow-md active:scale-95"
              >
                Access Dashboard
              </button>
            </form>
          </div>
        )}

        {/* Bio Section */}
        {settings.showBio && (
          <div className="mb-6 p-6 rounded-xl shadow-sm text-center border-b" style={{ backgroundColor: settings.theme.cardColor }}>
            <img 
              src="https://picsum.photos/150/150" 
              alt="Profile" 
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-md"
            />
            <p className="text-lg font-medium opacity-90 italic">"{settings.bioText}"</p>
          </div>
        )}

        {/* Feed */}
        <div className="space-y-6">
          {posts.length === 0 ? (
            <div className="text-center py-20 opacity-50">
              <i className="fa-solid fa-cloud text-5xl mb-4"></i>
              <p>No posts yet. Stay tuned!</p>
            </div>
          ) : (
            posts.map(post => (
              <PostCard key={post.id} post={post} cardColor={settings.theme.cardColor} />
            ))
          )}
        </div>
      </main>

      <footer className="w-full py-8 text-center text-sm opacity-50">
        &copy; {new Date().getFullYear()} {settings.theme.navTitle} • Built for Creators
      </footer>
    </div>
  );
};

export default UserPanel;
