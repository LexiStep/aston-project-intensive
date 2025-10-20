import { useState, useCallback } from "react";
import CommentCard from "../../../entities/comment/ui/CommentCard";
import styles from "./CommentList.module.css";
import { useComments } from "../../../features/CommentList/model/hooks/useComments";
import { ItemList } from "../../../shared/ui/ItemList/ItemList";

export function CommentList() {
  const { comments, error, isLoading } = useComments();

  const [allExpanded, setAllExpanded] = useState(true);

  const toggleExpand = useCallback(() => {
    setAllExpanded((prev) => !prev);
  }, []);

  if (isLoading) return <div>Загрузка комментариев...</div>;
  if (error) return <div>Ошибка загрузки комментариев</div>;
  if (!comments || comments.length === 0)
    return <div>Комментарии отсутствуют</div>;

  return (
    <div className={styles.container}>
      <button className={styles.toggleBtn} onClick={toggleExpand}>
        {allExpanded ? "Свернуть все" : "Развернуть все"}
      </button>
      {allExpanded && (
        <ItemList
          items={comments}
          renderItem={(comment) => (
            <CommentCard key={comment.id} comment={comment} />
          )}
        />
      )}
    </div>
  );
}

export default CommentList;
