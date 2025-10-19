import { useGetPostsQuery } from "../../../../entities/post/api/postsApi";

export const usePosts = () => {
  const { data: posts, error, isLoading } = useGetPostsQuery();
  return { posts, error, isLoading };
};
