import CommentList from "../widgets/CommentList/ui/CommentList";
import PostsListWithLoading from "../widgets/PostList/ui/PostList";

import styles from "../shared/layouts/MainLayout.module.css";
import { usePosts } from "../features/PostList/model/hooks/usePosts";

export default function Posts() {
  const { isLoading } = usePosts();

  return (
    <div className={styles.containerPostComment}>
      <PostsListWithLoading isLoading={isLoading} />
      <CommentList />
    </div>
  );
}
