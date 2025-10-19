import styles from "./TodoCard.module.css";

export interface TodoCardProps {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

function TodoCard({ todo }: { todo: TodoCardProps }) {
  const statusClass = todo.completed ? styles.completed : styles.pending;

  return (
    <div className={styles.card}>
      <h4 className={styles.title}>{todo.title}</h4>
      <p className={styles.info}>User ID: {todo.userId}</p>
      <p className={`${styles.status} ${statusClass}`}>
        Статус: {todo.completed ? "Выполнено" : "В процессе"}
      </p>
    </div>
  );
}

export default TodoCard;
