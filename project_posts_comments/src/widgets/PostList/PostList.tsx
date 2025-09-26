import styles from "./PostList.module.css";
import PostCard from "../../entities/post/ui/PostCard";

const posts = [
  {
    id: 1,
    title: "Заглушка поста №1",
    author: "Автор 1",
    date: "2025-09-23",
    content: "Это заглушка содержимого первого поста.",
  },
  {
    id: 2,
    title: "Заглушка поста №2",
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

export function PostsList() {
  return (
    <div className={styles.container}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
