import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUserTodos,
  todosSelectors,
} from "../entities/user/model/slice/userSlice";
import TodoCard from "../entities/todo/ui/TodoCard";
import type { RootState, AppDispatch } from "../app/providers/store/store";
import { ItemList } from "../shared/ui/ItemList/ItemList";

export default function UserTodos() {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);
  const dispatch = useDispatch<AppDispatch>();

  const todos = useSelector((state: RootState) =>
    todosSelectors.selectAll(state)
  );
  const status = useSelector((state: RootState) => state.user.status);
  const error = useSelector((state: RootState) => state.user.error);

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserTodos(userId));
    }
  }, [userId, dispatch]);

  if (status === "loading") return <div>Загрузка задач...</div>;
  if (status === "failed") return <div>Ошибка: {error}</div>;
  if (!todos.length || !userId)
    return (
      <div>
        Пожалуйста, выберите пост, чтобы просмотреть задачи пользователя
      </div>
    );

  return (
    <div>
      <ItemList
        items={todos}
        renderItem={(todo) => <TodoCard key={todo.id} todo={todo} />}
      />
    </div>
  );
}
