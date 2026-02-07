import { auth } from "@/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/mongodb";
import Post from "@/lib/models/Post";
import { IPost, IUser } from "@/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface PostDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  const { id } = await params;

  await connectDB();

  const post = await Post.findById(id)
    .populate("author", "name email image")
    .populate("comments.user", "name image")
    .lean<IPost>();

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Post Not Found
          </h1>
          <Link href="/posts" className="text-blue-600 hover:underline">
            Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  const author = post.author as IUser;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/posts"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Back to Posts
      </Link>

      <article className="bg-white rounded-lg shadow-md p-8">
        {/* Author Info */}
        <div className="flex items-center space-x-3 mb-6">
          {author.image && (
            <img
              src={author.image}
              alt={author.name}
              className="w-12 h-12 rounded-full"
            />
          )}
          <div>
            <p className="font-semibold text-gray-900">{author.name}</p>
            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Description */}
        <div className="prose max-w-none mb-8">
          <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
            {post.description}
          </p>
        </div>

        {/* Stats */}
        <div className="border-t pt-4 flex items-center space-x-6 text-gray-600">
          <span>👍 {post.likes?.length || 0} likes</span>
          <span>💬 {post.comments?.length || 0} comments</span>
        </div>
      </article>
    </div>
  );
}
