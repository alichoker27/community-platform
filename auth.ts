import NextAuth, { DefaultSession } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      bio?: string;
      location?: string;
      website?: string;
      skills?: string[];
    } & DefaultSession["user"];
  }
}

interface GitHubProfile {
  id: number;
  name?: string;
  email?: string;
  avatar_url?: string;
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      await connectDB();

      try {
        // Type guard for email
        if (!user.email) {
          return false;
        }

        let existingUser = await User.findOne({ email: user.email });

        const githubProfile = profile as unknown as GitHubProfile;

        if (!existingUser) {
          existingUser = await User.create({
            name: user.name || githubProfile?.name || "",
            email: user.email,
            image: user.image || githubProfile?.avatar_url || "",
            githubId: githubProfile?.id?.toString() || "",
          });
        } else {
          existingUser.githubId = githubProfile?.id?.toString() || "";
          existingUser.image = user.image || githubProfile?.avatar_url || "";
          await existingUser.save();
        }

        return true;
      } catch (error) {
        console.error("Error in signIn callback:", error);
        return false;
      }
    },
    async session({ session, token }) {
      await connectDB();

      if (session.user?.email) {
        const user = await User.findOne({ email: session.user.email });
        if (user) {
          session.user.id = user._id.toString();
          session.user.bio = user.bio;
          session.user.location = user.location;
          session.user.website = user.website;
          session.user.skills = user.skills;
        }
      }

      return session;
    },
  },
  pages: {
    signIn: "/",
  },
  secret: process.env.AUTH_SECRET,
});
