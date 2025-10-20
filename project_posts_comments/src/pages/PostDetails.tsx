import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPostById,
  postSelectors,
} from "../entities/post/model/slice/postSlice";
import type { RootState, AppDispatch } from "../app/providers/store/store";
import PostCard from "../entities/post/ui/PostCard";

import CommentCard from "../entities/comment/ui/CommentCard";
import { useGetCommentsByPostIdQuery } from "../entities/comment/api/commentsApi";

import styles from "../widgets/CommentList/ui/CommentList.module.css";
import { ItemList } from "../shared/ui/ItemList/ItemList";

export default function PostDetails() {
  const { id } = useParams<{ id: string }>();
  const postId = Number(id);

  const dispatch = useDispatch<AppDispatch>();

  const post = useSelector((state: RootState) =>
    postSelectors.selectById(state, postId)
  );
  const status = useSelector((state: RootState) => state.post.status);
  const error = useSelector((state: RootState) => state.post.error);

  const {
    data: comments,
    isLoading: commentsLoading,
    error: commentsError,
  } = useGetCommentsByPostIdQuery(postId, { skip: !postId });

  const [allExpanded, setAllExpanded] = useState(true);

  const toggleExpand = useCallback(() => {
    setAllExpanded((prev) => !prev);
  }, []);

  useEffect(() => {
    if (postId) {
      dispatch(fetchPostById(postId));
    }
  }, [postId, dispatch]);

  if (status === "loading" || commentsLoading) return <div>Загрузка...</div>;
  if (status === "failed") return <div>Ошибка: {error}</div>;
  if (commentsError) return <div>Ошибка загрузки комментариев</div>;
  if (!post)
    return <div>Пожалуйста, выберите пост, чтобы просмотреть информацию.</div>;

  return (
    <div>
      <PostCard post={post} />
      <h3>Комментарии:</h3>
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
