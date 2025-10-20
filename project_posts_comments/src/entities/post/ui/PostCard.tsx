import { Link } from "react-router-dom";
import styles from "./PostCard.module.css";
import type { PostCardProps } from "../model/types";

function PostCard({ post }: { post: PostCardProps }) {
  return (
    <div className={styles.card}>
      <h2>
        <Link to={`/posts/${post.id}`}>{post.title}</Link>
      </h2>
      <p>
        <b>Автор:{post.userId}</b>
      </p>
      <p>
        <b>Дата:</b>
      </p>
      <p>{post.body}</p>
    </div>
  );
}

export default PostCard;
