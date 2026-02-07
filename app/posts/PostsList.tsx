"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PostCard from "@/components/PostCard";
import { IPost } from "@/types";

interface PostsListProps {
  initialPosts: IPost[];
}

export default function PostsList({ initialPosts }: PostsListProps) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        setPosts(posts.filter((post) => post._id.toString() !== id));
        router.refresh();
      } else {
        alert("Failed to delete post");
      }
    } catch (error) {
      alert("Error deleting post");
    }
  };

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <PostCard
          key={post._id.toString()}
          post={post}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
