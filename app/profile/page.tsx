import { auth } from "@/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";
import Post from "@/lib/models/Post";
import { IUser, IPost } from "@/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/");
  }

  await connectDB();

  const user = await User.findOne({ email: session.user.email }).lean<IUser>();

  if (!user) {
    redirect("/");
  }

  const userPosts = await Post.find({ author: user._id })
    .sort({ createdAt: -1 })
    .lean<IPost[]>();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-4">
            {user.image && (
              <img
                src={user.image}
                alt={user.name}
                className="w-20 h-20 rounded-full border-4 border-blue-400"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>
          <Link
            href="/profile/edit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
          >
            Edit Profile
          </Link>
        </div>

        {user.bio && <p className="text-gray-700 mb-4">{user.bio}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          {user.location && (
            <div>
              <span className="font-semibold">📍 Location:</span>{" "}
              {user.location}
            </div>
          )}
          {user.website && (
            <div>
              <span className="font-semibold">🌐 Website:</span>{" "}
              <a
                href={user.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                {user.website}
              </a>
            </div>
          )}
        </div>

        {user.skills && user.skills.length > 0 && (
          <div className="mt-4">
            <p className="font-semibold text-gray-700 mb-2">Skills:</p>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* User's Posts */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          My Posts ({userPosts.length})
        </h2>
        {userPosts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500">You have not created any posts yet.</p>
            <Link
              href="/posts/new"
              className="inline-block mt-4 text-blue-600 hover:underline"
            >
              Create your first post
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {userPosts.map((post) => (
              <div
                key={post._id.toString()}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <Link href={`/posts/${post._id}`}>
                  <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-2 mb-3">
                    {post.description}
                  </p>
                </Link>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  <div className="flex space-x-4">
                    <span>{post.likes?.length || 0} likes</span>
                    <span>{post.comments?.length || 0} comments</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
