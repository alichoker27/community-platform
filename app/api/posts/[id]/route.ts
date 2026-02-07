import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import connectDB from "@/lib/mongodb";
import Post from "@/lib/models/Post";
import User from "@/lib/models/User";
import { ApiResponse, IPost } from "@/types";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// GET single post
export async function GET(
  request: NextRequest,
  { params }: RouteParams,
): Promise<NextResponse<ApiResponse<IPost>>> {
  try {
    const { id } = await params;
    await connectDB();

    const post = await Post.findById(id)
      .populate("author", "name email image")
      .populate("comments.user", "name image")
      .lean<IPost>();

    if (!post) {
      return NextResponse.json(
        { success: false, error: "Post not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}

// PATCH update post
export async function PATCH(
  request: NextRequest,
  { params }: RouteParams,
): Promise<NextResponse<ApiResponse<IPost>>> {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { id } = await params;
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    const post = await Post.findById(id);

    if (!post) {
      return NextResponse.json(
        { success: false, error: "Post not found" },
        { status: 404 },
      );
    }

    if (post.author.toString() !== user?._id.toString()) {
      return NextResponse.json(
        { success: false, error: "Forbidden: Not the post author" },
        { status: 403 },
      );
    }

    const body = await request.json();
    const { title, description, tags } = body;

    if (title) post.title = title;
    if (description) post.description = description;
    if (tags) post.tags = tags;

    await post.save();
    await post.populate("author", "name email image");

    return NextResponse.json({ success: true, data: post.toObject() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}

// DELETE post
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams,
): Promise<NextResponse<ApiResponse>> {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { id } = await params;
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    const post = await Post.findById(id);

    if (!post) {
      return NextResponse.json(
        { success: false, error: "Post not found" },
        { status: 404 },
      );
    }

    if (post.author.toString() !== user?._id.toString()) {
      return NextResponse.json(
        { success: false, error: "Forbidden: Not the post author" },
        { status: 403 },
      );
    }

    await Post.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
