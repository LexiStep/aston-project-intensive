import { useGetCommentsQuery } from "../../../../entities/comment/api/commentsApi";

export const useComments = () => {
  const { data: comments, error, isLoading } = useGetCommentsQuery();
  return { comments, error, isLoading };
};
