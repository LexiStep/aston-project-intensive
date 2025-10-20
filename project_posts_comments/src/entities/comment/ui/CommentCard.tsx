import type { CommentCardProps } from "../model/types";
import styles from "./CommentCard.module.css";

function CommentCard({ comment }: { comment: CommentCardProps }) {
  return (
    <div className={styles.card}>
      <h4>{comment.name}</h4>
      <p>
        <a>{comment.email}</a>
      </p>
      <p>{comment.body}</p>
    </div>
  );
}

export default CommentCard;
