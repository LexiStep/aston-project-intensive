import styles from "./PostCard.module.css";

interface PostCardProps {
  title: string;
  author: string;
  date: string;
  content: string;
}

function PostCard({ post }: { post: PostCardProps }) {
  return (
    <div className={styles.card}>
      <h2>{post.title}</h2>
      <p>
        <b>Автор:</b> {post.author}
      </p>
      <p>
        <b>Дата:</b> {post.date}
      </p>
      <p>{post.content}</p>
    </div>
  );
}

export default PostCard;
