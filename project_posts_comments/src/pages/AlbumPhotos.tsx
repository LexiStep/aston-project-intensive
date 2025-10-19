// import { useParams } from "react-router-dom";

// export default function AlbumPhotos() {
//   const { id } = useParams<{ id: string }>();
//   const albumId = Number(id);

//   // Загрузите фотографии по albumId и отобразите их
//   // Например, используйте RTK Query или thunk

//   return <div>Здесь будут фотографии альбома {albumId}</div>;
// }

import { useParams } from "react-router-dom";
import { useGetPhotosByAlbumIdQuery } from "../entities/album/api/albumsApi";

export default function AlbumPhotos() {
  const { id } = useParams<{ id: string }>();
  const albumId = Number(id);

  const {
    data: photos,
    isLoading,
    error,
  } = useGetPhotosByAlbumIdQuery(albumId, {
    skip: !albumId,
  });

  if (isLoading) return <div>Загрузка фотографий...</div>;
  if (error) return <div>Ошибка загрузки фотографий</div>;
  if (!photos || photos.length === 0) return <div>Фотографии не найдены</div>;

  return (
    <div>
      <h2>Фотографии альбома #{albumId}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {photos.map((photo) => (
          <div key={photo.id} style={{ width: "16rem" }}>
            <img
              src={photo.thumbnailUrl}
              alt={photo.title}
              style={{ width: "100%", borderRadius: "0.6rem" }}
            />
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
