import styles from "./PostCard.module.css";

export interface PostCardProps {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function PostCard({ post }: { post: PostCardProps }) {
  return (
    <div className={styles.card}>
      <h2>{post.title}</h2>
      <p>
        <b>Автор:</b>
      </p>
      <p>
        <b>Дата:</b>
      </p>
      <p>{post.body}</p>
    </div>
  );
}

export default PostCard;
