import styles from "./PostList.module.css";
import { useCallback, useMemo, useState } from "react";

import PostCard from "../../../entities/post/ui/PostCard";

import {
  filterByLength,
  type LengthFilterType,
} from "../../../features/PostLengthFilter/lib/filterByLength";
import { PostLengthFilter } from "../../../features/PostLengthFilter/ui/PostLengthFilter";
import withLoading from "../../../shared/lib/hoc/withLoading";
import { usePosts } from "../../../features/PostList/model/hooks/usePosts";
import { ItemList } from "../../../shared/ui/ItemList/ItemList";

function PostsList() {
  const [lengthFilter, setLengthFilter] = useState<LengthFilterType>("all");
  const { posts, error } = usePosts();

  const filteredPosts = useMemo(() => {
    return filterByLength(posts ?? [], lengthFilter);
  }, [lengthFilter, posts]);

  const onFilterChange = useCallback((newFilter: LengthFilterType) => {
    setLengthFilter(newFilter);
  }, []);

  if (error) {
    return <div>Ошибка загрузки постов.</div>;
  }

  return (
    <div className={styles.containerFilterPost}>
      <PostLengthFilter selected={lengthFilter} onChange={onFilterChange} />
      <div className={styles.container}>
        <ItemList
          items={filteredPosts}
          renderItem={(post) => <PostCard key={post.id} post={post} />}
        />
      </div>
    </div>
  );
}

const PostsListWithLoading = withLoading(PostsList);

export default PostsListWithLoading;
