import { useState, useCallback } from "react";
import CommentCard from "../../../entities/comment/ui/CommentCard";
import styles from "./CommentList.module.css";
import { useComments } from "../../../features/CommentList/model/hooks/useComments";

export function CommentList() {
  const { comments, error, isLoading } = useComments();

  const [allExpanded, setAllExpanded] = useState(true);

  const toggleExpand = useCallback(() => {
    setAllExpanded((prev) => !prev);
  }, []);

  // const [expanded, setExpanded] = useState<Record<number, boolean>>(() =>
  //   (comments ?? []).reduce((acc, comment) => {
  //     acc[comment.id] = true;
  //     return acc;
  //   }, {} as Record<number, boolean>)
  // );

  // const toggleExpand = useCallback((id: number) => {
  //   setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  // }, []);

  if (isLoading) return <div>Загрузка комментариев...</div>;
  if (error) return <div>Ошибка загрузки комментариев</div>;
  if (!comments || comments.length === 0)
    return <div>Комментарии отсутствуют</div>;

  return (
    <div className={styles.container}>
      <button className={styles.toggleBtn} onClick={toggleExpand}>
        {allExpanded ? "Свернуть все" : "Развернуть все"}
      </button>
      {allExpanded &&
        comments.map((comment) => (
          <div key={comment.id}>
            <CommentCard comment={comment} />
          </div>
        ))}
    </div>
  );
}

export default CommentList;
