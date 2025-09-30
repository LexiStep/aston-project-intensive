import { useState, useCallback } from "react";
import CommentCard from "../../../entities/comment/ui/CommentCard";
import styles from "./CommentList.module.css";

const comments = [
  {
    postId: 1,
    id: 1,
    name: "Иван Иванов",
    email: "ivan@mail.ru",
    body: "Очень интересный пост!",
  },
  {
    postId: 1,
    id: 2,
    name: "Светлана Петрова",
    email: "svetlana@mail.ru",
    body: "Спасибо за информацию.",
  },
  {
    postId: 2,
    id: 3,
    name: "Алексей Сидоров",
    email: "alex@mail.ru",
    body: "Жду продолжения...",
  },
];

export function CommentList() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>(() =>
    comments.reduce((acc, comment) => {
      acc[comment.id] = true;
      return acc;
    }, {} as Record<number, boolean>)
  );

  const toggleExpand = useCallback((id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <div className={styles.container}>
      {comments.map((comment) => (
        <div key={comment.id}>
          <button
            className={styles.toggleBtn}
            onClick={() => toggleExpand(comment.id)}
          >
            {expanded[comment.id] ? "Свернуть" : "Развернуть"}
          </button>
          {expanded[comment.id] && <CommentCard comment={comment} />}
        </div>
      ))}
    </div>
  );
}

export default CommentList;
