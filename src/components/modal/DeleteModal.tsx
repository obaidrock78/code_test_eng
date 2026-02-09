import React from 'react';
import { useDispatch } from 'react-redux';
import { deletePostApi } from '../../store/postSlice';
import type { AppDispatch } from '../../store';

const DeleteModal = ({ postId, onClose }: { postId: number; onClose: () => void }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = async () => {
    try {
      await dispatch(deletePostApi(postId)).unwrap();
      onClose();
    } catch (error) {
      alert("Error deleting post");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
      <div className="bg-white p-8 rounded-2xl w-full max-w-[550px] shadow-2xl">
        <h2 className="text-xl font-bold mb-10">Are you sure you want to delete this item?</h2>
        <div className="flex justify-end gap-4">
          <button onClick={onClose} className="px-8 py-2 border border-black rounded-lg font-bold hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleDelete} className="px-8 py-2 bg-[#FF5151] text-white rounded-lg font-bold hover:bg-[#d44343]">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;