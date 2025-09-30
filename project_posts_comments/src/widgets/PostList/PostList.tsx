import styles from "./PostList.module.css";
import { useCallback, useMemo, useState } from "react";

import PostCard from "../../entities/post/ui/PostCard";

import {
  filterByLength,
  type LengthFilterType,
} from "../../features/PostLengthFilter/lib/filterByLength";
import { PostLengthFilter } from "../../features/PostLengthFilter/ui/PostLengthFilter";
import withLoading from "../../shared/lib/hoc/withLoading";

const posts = [
  {
    id: 1,
    title: "Пост номер 1",
    author: "Автор 1",
    date: "2025-09-23",
    content: "Это заглушка содержимого первого поста.",
  },
  {
    id: 2,
    title: "Пост №2",
    author: "Автор 2",
    date: "2025-09-22",
    content: "Это заглушка содержимого второго поста.",
  },
  {
    id: 3,
    title: "Заглушка поста №3",
    author: "Автор 3",
    date: "2025-09-21",
    content: "Это заглушка содержимого третьего поста.",
  },
];

function PostsList() {
  const [lengthFilter, setLengthFilter] = useState<LengthFilterType>("all");
  // const [isLoading, setIsLoading] = useState(false);

  const filteredPosts = useMemo(() => {
    return filterByLength(posts, lengthFilter);
  }, [lengthFilter]);

  const onFilterChange = useCallback((newFilter: LengthFilterType) => {
    setLengthFilter(newFilter);
  }, []);

  return (
    <div className={styles.containerFilterPost}>
      <PostLengthFilter selected={lengthFilter} onChange={onFilterChange} />
      <div className={styles.container}>
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

const PostsListWithLoading = withLoading(PostsList);

export default PostsListWithLoading;
