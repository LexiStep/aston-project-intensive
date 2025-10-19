import { useEffect } from "react";
import {
  // useNavigate,
  useParams,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUserAlbums,
  albumsSelectors,
} from "../entities/user/model/slice/userSlice";

import type { RootState, AppDispatch } from "../app/providers/store/store";
import AlbumCard from "../entities/album/ui/AlbumCard";

export default function UserAlbums() {
  // const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();
  const userId = Number(id);
  const dispatch = useDispatch<AppDispatch>();

  const albums = useSelector((state: RootState) =>
    albumsSelectors.selectAll(state)
  );
  const status = useSelector((state: RootState) => state.user.status);
  const error = useSelector((state: RootState) => state.user.error);

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserAlbums(userId));
    }
  }, [userId, dispatch]);

  if (status === "loading") return <div>Загрузка альбомов...</div>;
  if (status === "failed") return <div>Ошибка: {error}</div>;
  if (!albums.length || !userId)
    return (
      <div>
        Пожалуйста, выберите пост, чтобы просмотреть альбомы пользователя.
      </div>
    );

  return (
    <div>
      {albums.map((album) => (
        <AlbumCard
          // onClick={() => navigate(`/albums/${album.id}/photos`)}
          key={album.id}
          album={album}
        />
      ))}
    </div>
  );
}
