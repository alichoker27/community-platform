import { auth } from "@/auth";
import { redirect } from "next/navigation";
import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";
import ProfileForm from "@/components/ProfileForm";
import { IUser } from "@/types";

export default async function EditProfilePage() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/");
  }

  await connectDB();

  const user = await User.findOne({ email: session.user.email }).lean<IUser>();

  if (!user) {
    redirect("/");
  }

  // Serialize the user data to remove MongoDB-specific objects
  const serializedUser = JSON.parse(JSON.stringify(user));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <ProfileForm user={serializedUser} />
    </div>
  );
}
