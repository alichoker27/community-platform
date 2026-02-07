import { auth } from "@/auth";
import { redirect } from "next/navigation";
import PostForm from "@/components/PostForm";

export default async function NewPostPage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <PostForm />
    </div>
  );
}
