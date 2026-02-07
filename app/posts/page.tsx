import { auth } from "@/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/mongodb";
import Post from "@/lib/models/Post";
import PostsList from "./PostsList";
import { IPost } from "@/types";

export const dynamic = "force-dynamic";

export default async function PostsPage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  await connectDB();

  const posts = await Post.find()
    .populate("author", "name email image")
    .sort({ createdAt: -1 })
    .lean<IPost[]>();

  // Serialize data properly
  const serializedPosts = JSON.parse(JSON.stringify(posts));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Community Posts</h1>
      </div>

      {serializedPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No posts yet. Be the first to create one!
          </p>
        </div>
      ) : (
        <PostsList initialPosts={serializedPosts} />
      )}
    </div>
  );
}
