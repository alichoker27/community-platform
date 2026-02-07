"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold hover:text-blue-400 transition"
          >
            DevCommunity
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            {status === "loading" ? (
              <div className="text-gray-400">Loading...</div>
            ) : session ? (
              <>
                <Link
                  href="/posts"
                  className="hover:text-blue-400 transition font-medium"
                >
                  Posts
                </Link>
                <Link
                  href="/posts/new"
                  className="hover:text-blue-400 transition font-medium"
                >
                  Create Post
                </Link>
                <Link
                  href="/profile"
                  className="hover:text-blue-400 transition font-medium"
                >
                  Profile
                </Link>
                <div className="flex items-center space-x-3">
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-8 h-8 rounded-full border-2 border-blue-400"
                    />
                  )}
                  <button
                    onClick={() => signOut()}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition font-medium"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={() => signIn("github")}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition font-medium"
              >
                Sign In with GitHub
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
