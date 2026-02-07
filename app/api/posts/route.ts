import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import connectDB from "@/lib/mongodb";
import Post from "@/lib/models/Post";
import User from "@/lib/models/User";
import { ApiResponse, IPost } from "@/types";

// GET all posts
export async function GET(
  request: NextRequest,
): Promise<NextResponse<ApiResponse<IPost[]>>> {
  try {
    await connectDB();

    const posts = await Post.find()
      .populate("author", "name email image")
      .sort({ createdAt: -1 })
      .lean<IPost[]>();

    return NextResponse.json({ success: true, data: posts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}

// POST create new post
export async function POST(
  request: NextRequest,
): Promise<NextResponse<ApiResponse<IPost>>> {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 },
      );
    }

    const body = await request.json();
    const { title, description, tags } = body;

    if (!title || !description) {
      return NextResponse.json(
        { success: false, error: "Title and description are required" },
        { status: 400 },
      );
    }

    const post = await Post.create({
      title,
      description,
      author: user._id,
      tags: tags || [],
    });

    await post.populate("author", "name email image");

    return NextResponse.json(
      { success: true, data: post.toObject() },
      { status: 201 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
