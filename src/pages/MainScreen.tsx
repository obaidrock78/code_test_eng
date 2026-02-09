import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../store/postSlice';
import { logout } from '../store/userSlice'; // Logout action import karein
import PostForm from '../components/PostForm';
import PostCard from '../components/PostCard';
import { LogOut } from 'lucide-react'; // Professional icon ke liye
import type { AppDispatch, RootState } from '../store';

const MainScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  // Store se data aur username dono nikalna
  const { items: posts, status } = useSelector((state: RootState) => state.posts);
  const { username } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="w-full max-w-[800px] bg-white min-h-screen shadow-md">
      {/* Header with Logout Button */}
      <header className="bg-[#7695EC] p-6 flex justify-between items-center text-white">
        <h1 className="text-2xl font-bold">CodeLeap Network</h1>
        
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium hidden sm:inline">
            Welcome, <b>{username}</b>
          </span>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors font-bold text-sm border border-white/20"
          >
            <LogOut size={16} />
            LOGOUT
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6">
        <PostForm />
        
        {/* Loading & Posts State */}
        <div className="flex flex-col gap-6 mt-6">
          {status === 'loading' && (
            <div className="flex justify-center p-10">
              <p className="text-[#777777] font-bold animate-pulse">Loading posts...</p>
            </div>
          )}
          
          {posts.length === 0 && status === 'succeeded' && (
            <p className="text-center text-[#777777] py-10">No posts yet. Be the first to post!</p>
          )}

          {posts.map((p: any) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainScreen;