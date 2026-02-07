import { auth } from "@/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/mongodb";
import Post from "@/lib/models/Post";
import User from "@/lib/models/User";
import PostForm from "@/components/PostForm";
import { IPost } from "@/types";

interface EditPostPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/");
  }

  const { id } = await params;

  await connectDB();

  const user = await User.findOne({ email: session.user.email });
  const post = await Post.findById(id).lean<IPost>();

  if (!post) {
    redirect("/posts");
  }

  // Check if user is author
  if (post.author.toString() !== user?._id.toString()) {
    redirect("/posts");
  }

  // Serialize the post data to remove MongoDB-specific objects
  const serializedPost = JSON.parse(JSON.stringify(post));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <PostForm initialData={serializedPost} isEdit={true} />
    </div>
  );
}
