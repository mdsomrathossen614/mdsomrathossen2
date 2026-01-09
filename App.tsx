
import React, { useState, useEffect, useCallback } from 'react';
import { Post, MediaType, SiteSettings, AppState } from './types';
import { hashPassword, verifyPassword } from './utils/security';
import UserPanel from './components/UserPanel';
import AdminPanel from './components/AdminPanel';

const INITIAL_PASSWORD = "aspsomrat";

const DEFAULT_SETTINGS: SiteSettings = {
  theme: {
    primaryColor: '#1877F2', // Facebook Blue
    backgroundColor: '#f0f2f5',
    cardColor: '#ffffff',
    textColor: '#1c1e21',
    navTitle: 'SocialStream'
  },
  showBio: true,
  bioText: 'Welcome to my dynamic personal feed!'
};

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [adminPasswordHash, setAdminPasswordHash] = useState<string>('');
  const [isInitializing, setIsInitializing] = useState(true);

  // Initialize state from LocalStorage
  useEffect(() => {
    const init = async () => {
      const storedPosts = localStorage.getItem('ss_posts');
      const storedSettings = localStorage.getItem('ss_settings');
      const storedHash = localStorage.getItem('ss_admin_hash');
      const sessionActive = localStorage.getItem('ss_admin_session') === 'true';

      if (storedPosts) setPosts(JSON.parse(storedPosts));
      if (storedSettings) setSettings(JSON.parse(storedSettings));
      
      if (storedHash) {
        setAdminPasswordHash(storedHash);
      } else {
        const initialHash = await hashPassword(INITIAL_PASSWORD);
        setAdminPasswordHash(initialHash);
        localStorage.setItem('ss_admin_hash', initialHash);
      }

      if (sessionActive) setIsAdmin(true);
      setIsInitializing(false);
    };
    init();
  }, []);

  // Persist Changes
  useEffect(() => {
    if (!isInitializing) {
      localStorage.setItem('ss_posts', JSON.stringify(posts));
      localStorage.setItem('ss_settings', JSON.stringify(settings));
      localStorage.setItem('ss_admin_hash', adminPasswordHash);
    }
  }, [posts, settings, adminPasswordHash, isInitializing]);

  const handleLogin = async (password: string) => {
    const isValid = await verifyPassword(password, adminPasswordHash);
    if (isValid) {
      setIsAdmin(true);
      localStorage.setItem('ss_admin_session', 'true');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('ss_admin_session');
  };

  const handleAddPost = (newPost: Post) => {
    setPosts(prev => [newPost, ...prev]);
  };

  const handleDeletePost = (id: string) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  const handleUpdateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
  };

  const handleUpdatePassword = async (oldPass: string, newPass: string) => {
    const isValid = await verifyPassword(oldPass, adminPasswordHash);
    if (isValid) {
      const newHash = await hashPassword(newPass);
      setAdminPasswordHash(newHash);
      return { success: true };
    }
    return { success: false, message: "Incorrect old password." };
  };

  if (isInitializing) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div 
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: settings.theme.backgroundColor, color: settings.theme.textColor }}
    >
      {isAdmin ? (
        <AdminPanel 
          posts={posts} 
          settings={settings}
          onLogout={handleLogout}
          onAddPost={handleAddPost}
          onDeletePost={handleDeletePost}
          onUpdateSettings={handleUpdateSettings}
          onUpdatePassword={handleUpdatePassword}
        />
      ) : (
        <UserPanel 
          posts={posts} 
          settings={settings}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
};

export default App;
