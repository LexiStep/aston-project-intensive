import { Link } from "react-router-dom";
import styles from "./AlbumCard.module.css";

export interface AlbumCardProps {
  userId: number;
  id: number;
  title: string;
}

function AlbumCard({ album }: { album: AlbumCardProps }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>
        <h2>
          <Link to={`/albums/${album.id}/photos`}>{album.title}</Link>
        </h2>
      </h3>
      <p className={styles.info}>User ID: {album.userId}</p>
      <p className={styles.info}>Album ID: {album.id}</p>
    </div>
  );
}

export default AlbumCard;
