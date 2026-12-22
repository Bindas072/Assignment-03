import { axiosInstance } from "../config";
import type { Comment } from "./Comments.types";

export const getComments = async (): Promise<Comment[]> => {
  const response = await axiosInstance.get<Comment[]>("/comments");

  return response.data;
};