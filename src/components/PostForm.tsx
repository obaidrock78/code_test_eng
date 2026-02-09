import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../store/postSlice';
import type { AppDispatch, RootState } from '../store';

const PostForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { username } = useSelector((state: RootState) => state.user);
  
  // Professional way to type dispatch for Thunks
  const dispatch = useDispatch<AppDispatch>();

  const handleCreate = async () => {
    if (title.trim() && content.trim() && username) {
      const postData = {
        username: username,
        title: title.trim(),
        content: content.trim(),
      };

      try {
        await dispatch(createPost(postData)).unwrap();
        // Post successful hone ke baad fields clear karein
        setTitle('');
        setContent('');
      } catch (error) {
        console.error("Failed to save the post: ", error);
        alert("Something went wrong while posting.");
      }
    }
  };

  return (
    <div className="border border-[#999999] p-6 rounded-2xl mb-6 bg-white">
      <h2 className="text-xl font-bold mb-6 text-black">What's on your mind?</h2>
      
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-black">Title</label>
          <input
            type="text"
            placeholder="Hello world"
            className="border border-[#777777] rounded-lg p-2 focus:ring-1 focus:ring-[#7695EC] outline-none text-black"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-black">Content</label>
          <textarea
            placeholder="Content here"
            rows={4}
            className="border border-[#777777] rounded-lg p-2 focus:ring-1 focus:ring-[#7695EC] outline-none resize-none text-black"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleCreate}
            disabled={!title.trim() || !content.trim()}
            className={`px-8 py-1.5 rounded-lg font-bold text-white transition-all 
              ${(title.trim() && content.trim()) 
                ? 'bg-[#7695EC] hover:bg-[#5a7bd4] active:scale-95' 
                : 'bg-[#cccccc] cursor-not-allowed'}`}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostForm;