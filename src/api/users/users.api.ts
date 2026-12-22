import { axiosInstance } from "../config";
import type { User } from "./users.types";

export const getUsers = async (): Promise<User[]> => {
  const response = await axiosInstance.get<User[]>("/users");

  return response.data;
};