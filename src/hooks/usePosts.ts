import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../api/postApi";
import type { Post } from "../types";


export const usePosts = () => {
  return useQuery<Post[], Error>({
    queryKey: ["posts"],
    queryFn: getPosts,
    staleTime: 1000 * 60 * 5, 
    retry: 2,                 
    refetchOnWindowFocus: false,
  });
};
