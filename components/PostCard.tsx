"use client";

import { useState } from "react";
import Link from "next/link";
import { IPost, IUser } from "@/types";
import { useSession } from "next-auth/react";
import ConfirmModal from "./ConfirmModal";

interface PostCardProps {
  post: IPost;
  onDelete?: (id: string) => void;
}

export default function PostCard({ post, onDelete }: PostCardProps) {
  const { data: session } = useSession();
  const author = post.author as IUser;
  const isAuthor = session?.user?.id === author._id.toString();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = async () => {
    if (onDelete) {
      onDelete(post._id.toString());
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {author.image && (
            <img
              src={author.image}
              alt={author.name}
              className="w-10 h-10 rounded-full"
            />
          )}
          <div>
            <p className="font-semibold text-gray-900">{author.name}</p>
            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        {isAuthor && (
          <div className="flex space-x-2">
            <Link
              href={`/posts/${post._id}/edit`}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="text-red-600 hover:text-red-800 text-sm font-medium"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <Link href={`/posts/${post._id}`}>
        <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition">
          {post.title}
        </h2>
        <p className="text-gray-700 mb-4 line-clamp-3">{post.description}</p>
      </Link>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{post.likes?.length || 0} likes</span>
        <span>{post.comments?.length || 0} comments</span>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
      />
    </div>
  );
}
