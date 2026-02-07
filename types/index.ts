import { Types } from "mongoose";

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  image?: string;
  githubId?: string;
  bio?: string;
  location?: string;
  website?: string;
  skills?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IComment {
  user: Types.ObjectId | IUser;
  text: string;
  createdAt: Date;
}

export interface IPost {
  _id: Types.ObjectId;
  title: string;
  description: string;
  author: Types.ObjectId | IUser;
  tags?: string[];
  likes?: Types.ObjectId[];
  comments?: IComment[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
