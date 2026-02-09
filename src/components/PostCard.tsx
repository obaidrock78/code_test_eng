import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { formatDistanceToNow } from 'date-fns';
import { Trash2, Edit } from 'lucide-react';
import type { RootState } from '../store';
import DeleteModal from './modal/DeleteModal';
import EditModal from './modal/EditModal';

const PostCard = ({ post }: { post: any }) => {
  const { username } = useSelector((state: RootState) => state.user);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const isOwner = username === post.username;

  return (
    <div className="border border-[#999999] rounded-2xl overflow-hidden mb-6 bg-white">
      <div className="bg-[#7695EC] p-4 flex justify-between items-center text-white">
        <h3 className="font-bold text-lg truncate max-w-[80%]">{post.title}</h3>
        {isOwner && (
          <div className="flex gap-4">
            <button onClick={() => setIsDeleteOpen(true)} className="hover:scale-110 transition-transform">
              <Trash2 size={20} />
            </button>
            <button onClick={() => setIsEditOpen(true)} className="hover:scale-110 transition-transform">
              <Edit size={20} />
            </button>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-4 text-[#777777] text-sm">
          <span className="font-bold">@{post.username}</span>
          <span>{formatDistanceToNow(new Date(post.created_datetime))} ago</span>
        </div>
        <p className="whitespace-pre-wrap text-black leading-relaxed">{post.content}</p>
      </div>

      {isDeleteOpen && <DeleteModal postId={post.id} onClose={() => setIsDeleteOpen(false)} />}
      {isEditOpen && <EditModal post={post} onClose={() => setIsEditOpen(false)} />}
    </div>
  );
};

export default PostCard;