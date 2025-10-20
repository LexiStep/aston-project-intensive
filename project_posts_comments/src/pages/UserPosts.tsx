import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPostById,
  postSelectors,
} from "../entities/post/model/slice/postSlice";
import type { RootState, AppDispatch } from "../app/providers/store/store";
import PostCard from "../entities/post/ui/PostCard";
import { ItemList } from "../shared/ui/ItemList/ItemList";

export default function UserPosts() {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);
  const dispatch = useDispatch<AppDispatch>();

  const posts = useSelector((state: RootState) =>
    postSelectors.selectAll(state)
  );
  const status = useSelector((state: RootState) => state.post.status);
  const error = useSelector((state: RootState) => state.post.error);

  useEffect(() => {
    if (userId) {
      dispatch(fetchPostById(userId));
    }
  }, [userId, dispatch]);

  if (status === "loading") return <div>Загрузка...</div>;
  if (status === "failed") return <div>Ошибка: {error}</div>;
  if (!posts.length || !userId)
    return (
      <div>Пожалуйста, выберите пост, чтобы просмотреть все посты автора.</div>
    );

  return (
    <div>
      <ItemList
        items={posts}
        renderItem={(post) => <PostCard key={post.id} post={post} />}
      />
    </div>
  );
}
