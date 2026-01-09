
import React, { useState } from 'react';
import { Post, SiteSettings, MediaType } from '../types';

interface AdminPanelProps {
  posts: Post[];
  settings: SiteSettings;
  onLogout: () => void;
  onAddPost: (post: Post) => void;
  onDeletePost: (id: string) => void;
  onUpdateSettings: (settings: SiteSettings) => void;
  onUpdatePassword: (oldP: string, newP: string) => Promise<{success: boolean, message?: string}>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  posts, settings, onLogout, onAddPost, onDeletePost, onUpdateSettings, onUpdatePassword 
}) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'settings' | 'security'>('posts');
  
  // Post states
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCaption, setNewPostCaption] = useState('');
  const [newPostType, setNewPostType] = useState<MediaType>(MediaType.TEXT);

  // Settings states
  const [editedSettings, setEditedSettings] = useState<SiteSettings>(settings);

  // Password states
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passStatus, setPassStatus] = useState({ error: '', success: '' });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim() && newPostType === MediaType.TEXT) return;
    
    const post: Post = {
      id: Date.now().toString(),
      type: newPostType,
      content: newPostContent,
      caption: newPostCaption,
      createdAt: Date.now()
    };
    onAddPost(post);
    setNewPostContent('');
    setNewPostCaption('');
    alert('Post created successfully!');
  };

  const handleUpdatePass = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassStatus({ error: '', success: '' });
    const result = await onUpdatePassword(oldPass, newPass);
    if (result.success) {
      setPassStatus({ error: '', success: 'Password updated successfully!' });
      setOldPass('');
      setNewPass('');
    } else {
      setPassStatus({ error: result.message || 'Error', success: '' });
    }
  };

  const fileInputHandler = (type: MediaType) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPostContent(reader.result as string);
        setNewPostType(type);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white p-6 space-y-8 flex-shrink-0">
        <div>
          <h1 className="text-2xl font-black text-blue-400">ADMIN HUB</h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-bold">Creator Dashboard</p>
        </div>

        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('posts')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'posts' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-plus-circle w-5"></i> Manage Content
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'settings' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-palette w-5"></i> Site Design
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${activeTab === 'security' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-shield-halved w-5"></i> Security
          </button>
        </nav>

        <div className="pt-10 border-t border-slate-800">
          <button 
            onClick={onLogout}
            className="w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 hover:bg-red-600/20 text-red-400 transition-colors"
          >
            <i className="fa-solid fa-right-from-bracket w-5"></i> Logout
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-grow p-6 md:p-10 max-w-5xl mx-auto w-full">
        
        {activeTab === 'posts' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <section className="bg-white p-6 rounded-2xl shadow-sm border">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <i className="fa-solid fa-pen-to-square text-blue-500"></i> Create New Post
              </h2>
              <form onSubmit={handleCreatePost} className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                   <label className="cursor-pointer group flex flex-col items-center p-4 border-2 border-dashed rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all">
                     <i className="fa-solid fa-image text-2xl group-hover:scale-110 transition-transform mb-2"></i>
                     <span className="text-xs font-bold uppercase">Image</span>
                     <input type="file" accept="image/*" className="hidden" onChange={fileInputHandler(MediaType.IMAGE)} />
                   </label>
                   <label className="cursor-pointer group flex flex-col items-center p-4 border-2 border-dashed rounded-xl hover:border-red-500 hover:bg-red-50 transition-all">
                     <i className="fa-solid fa-video text-2xl group-hover:scale-110 transition-transform mb-2"></i>
                     <span className="text-xs font-bold uppercase">Video</span>
                     <input type="file" accept="video/*" className="hidden" onChange={fileInputHandler(MediaType.VIDEO)} />
                   </label>
                   <label className="cursor-pointer group flex flex-col items-center p-4 border-2 border-dashed rounded-xl hover:border-green-500 hover:bg-green-50 transition-all">
                     <i className="fa-solid fa-microphone text-2xl group-hover:scale-110 transition-transform mb-2"></i>
                     <span className="text-xs font-bold uppercase">Audio</span>
                     <input type="file" accept="audio/*" className="hidden" onChange={fileInputHandler(MediaType.AUDIO)} />
                   </label>
                   <button 
                    type="button" 
                    onClick={() => {setNewPostType(MediaType.TEXT); setNewPostContent('')}}
                    className="flex flex-col items-center p-4 border-2 border-dashed rounded-xl hover:border-yellow-500 hover:bg-yellow-50 transition-all"
                   >
                     <i className="fa-solid fa-font text-2xl mb-2"></i>
                     <span className="text-xs font-bold uppercase">Text</span>
                   </button>
                </div>

                {newPostContent && newPostType !== MediaType.TEXT && (
                  <div className="p-4 bg-gray-50 rounded-lg relative">
                    <p className="text-xs font-bold mb-2 text-blue-600">Media Selected:</p>
                    {newPostType === MediaType.IMAGE && <img src={newPostContent} className="h-32 rounded object-cover" />}
                    {newPostType === MediaType.VIDEO && <video src={newPostContent} className="h-32 rounded" controls />}
                    {newPostType === MediaType.AUDIO && <audio src={newPostContent} className="w-full" controls />}
                    <button onClick={() => setNewPostContent('')} className="absolute top-2 right-2 text-red-500"><i className="fa-solid fa-circle-xmark"></i></button>
                  </div>
                )}

                {newPostType === MediaType.TEXT && (
                   <textarea 
                    placeholder="What's on your mind?"
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="w-full p-4 bg-gray-50 rounded-xl border min-h-[120px] focus:ring-2 focus:ring-blue-500 outline-none"
                   />
                )}

                <input 
                  type="text"
                  placeholder="Add a caption or link..."
                  value={newPostCaption}
                  onChange={(e) => setNewPostCaption(e.target.value)}
                  className="w-full p-3 bg-gray-50 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <button 
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-[0.98]"
                >
                  Publish Post Instantly
                </button>
              </form>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <i className="fa-solid fa-list-check text-purple-500"></i> Manage Feed
              </h2>
              <div className="space-y-4">
                {posts.map(post => (
                  <div key={post.id} className="bg-white p-4 rounded-xl shadow-sm border flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        {post.type === MediaType.IMAGE && <i className="fa-solid fa-image text-blue-500"></i>}
                        {post.type === MediaType.VIDEO && <i className="fa-solid fa-video text-red-500"></i>}
                        {post.type === MediaType.AUDIO && <i className="fa-solid fa-music text-green-500"></i>}
                        {post.type === MediaType.TEXT && <i className="fa-solid fa-font text-yellow-500"></i>}
                      </div>
                      <div>
                        <p className="font-semibold text-sm truncate max-w-[200px]">{post.caption || 'No caption'}</p>
                        <p className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => onDeletePost(post.id)}
                      className="text-red-400 hover:text-red-600 p-2"
                    >
                      <i className="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                ))}
                {posts.length === 0 && <p className="text-center text-gray-400 py-10">You haven't posted anything yet.</p>}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="animate-in fade-in duration-500 space-y-6">
            <section className="bg-white p-6 rounded-2xl shadow-sm border">
              <h2 className="text-xl font-bold mb-6">Visual Customization</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold mb-2">Navigation Title</label>
                    <input 
                      type="text" 
                      value={editedSettings.theme.navTitle}
                      onChange={(e) => setEditedSettings({...editedSettings, theme: {...editedSettings.theme, navTitle: e.target.value}})}
                      className="w-full p-3 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Bio Text</label>
                    <input 
                      type="text" 
                      value={editedSettings.bioText}
                      onChange={(e) => setEditedSettings({...editedSettings, bioText: e.target.value})}
                      className="w-full p-3 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Primary Color</label>
                    <input 
                      type="color" 
                      value={editedSettings.theme.primaryColor}
                      onChange={(e) => setEditedSettings({...editedSettings, theme: {...editedSettings.theme, primaryColor: e.target.value}})}
                      className="w-full h-12 p-1 border rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Background Color</label>
                    <input 
                      type="color" 
                      value={editedSettings.theme.backgroundColor}
                      onChange={(e) => setEditedSettings({...editedSettings, theme: {...editedSettings.theme, backgroundColor: e.target.value}})}
                      className="w-full h-12 p-1 border rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="showBio"
                    checked={editedSettings.showBio}
                    onChange={(e) => setEditedSettings({...editedSettings, showBio: e.target.checked})}
                    className="w-5 h-5"
                  />
                  <label htmlFor="showBio" className="font-bold">Show Profile Bio Section</label>
                </div>

                <button 
                  onClick={() => {onUpdateSettings(editedSettings); alert('Settings Saved!')}}
                  className="w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all"
                >
                  Save & Apply Changes
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="animate-in fade-in duration-500">
            <section className="bg-white p-6 rounded-2xl shadow-sm border max-w-md mx-auto">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <i className="fa-solid fa-lock text-red-500"></i> Change Password
              </h2>
              <form onSubmit={handleUpdatePass} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-1">Current Password</label>
                  <input 
                    type="password"
                    value={oldPass}
                    onChange={(e) => setOldPass(e.target.value)}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">New Password</label>
                  <input 
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>
                {passStatus.error && <p className="text-red-500 text-sm">{passStatus.error}</p>}
                {passStatus.success && <p className="text-green-600 text-sm font-bold">{passStatus.success}</p>}
                <button 
                  type="submit"
                  className="w-full py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-black transition-all"
                >
                  Update Admin Password
                </button>
              </form>
            </section>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminPanel;
