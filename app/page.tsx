import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Home() {
  const session = await auth();

  if (session) {
    redirect("/posts");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
      <div className="text-center text-white px-4">
        <h1 className="text-6xl font-bold mb-6">Welcome to DevCommunity</h1>
        <p className="text-2xl mb-8 text-blue-100">
          Connect, Share, and Learn with Developers Worldwide
        </p>
        <div className="space-y-4">
          <p className="text-lg">
            Join our community to create posts, share knowledge, and build your
            developer profile.
          </p>
          <Link
            href="/api/auth/signin"
            className="inline-block bg-white text-blue-600 font-bold text-xl px-10 py-4 rounded-lg hover:bg-blue-50 transition shadow-lg"
          >
            Get Started with GitHub
          </Link>
        </div>
      </div>
    </div>
  );
}
