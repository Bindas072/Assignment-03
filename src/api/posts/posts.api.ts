import { axiosInstance } from "../config";
import type { Post } from "./posts.types";

export async function getPosts(): Promise<Post[]> {
  const response = await axiosInstance.get<Post[]>("/posts");
  return response.data;
}