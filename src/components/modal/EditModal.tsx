import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updatePostApi } from '../../store/postSlice';
import type { AppDispatch } from '../../store';

const EditModal = ({ post, onClose }: { post: any; onClose: () => void }) => {
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const dispatch = useDispatch<AppDispatch>();

  const handleSave = async () => {
    if (title && content) {
      try {
        await dispatch(updatePostApi({ id: post.id, title, content })).unwrap();
        onClose();
      } catch (error) {
        alert("Error updating post");
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
      <div className="bg-white p-8 rounded-2xl w-full max-w-[550px] shadow-2xl">
        <h2 className="text-xl font-bold mb-6">Edit item</h2>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold">Title</label>
            <input 
              className="border border-[#777777] rounded-lg p-2 outline-none focus:ring-1 focus:ring-brand-blue"
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold">Content</label>
            <textarea 
              rows={4}
              className="border border-[#777777] rounded-lg p-2 outline-none focus:ring-1 focus:ring-brand-blue resize-none"
              value={content} 
              onChange={(e) => setContent(e.target.value)} 
            />
          </div>
        </div>
        <div className="flex justify-end gap-4 mt-8">
          <button onClick={onClose} className="px-8 py-2 border border-black rounded-lg font-bold">Cancel</button>
          <button 
            onClick={handleSave} 
            disabled={!title || !content}
            className="px-8 py-2 bg-[#47B845] text-white rounded-lg font-bold hover:bg-[#3e9c3c] disabled:bg-gray-300"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;