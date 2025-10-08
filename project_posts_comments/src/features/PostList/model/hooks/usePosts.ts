import { useGetPostsQuery } from "../api/postsApi";

export const usePosts = () => {
  const { data: posts, error, isLoading } = useGetPostsQuery();
  return { posts, error, isLoading };
};
