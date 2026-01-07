import type { Post } from "../types";
import { axiosInstance } from "./axioInstance";

export const getPosts = async (): Promise<Post[]> => {
  const response = await axiosInstance.get<Post[]>("/posts");
  return response.data;
};
