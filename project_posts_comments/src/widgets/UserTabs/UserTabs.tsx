import { NavLink, useParams } from "react-router-dom";
import styles from "./UserTabs.module.css";
export function UserTabs() {
  const { id } = useParams();

  // if (!id) return null;

  return (
    <nav className={styles.tabsContainer}>
      <NavLink
        to="/posts"
        className={({ isActive }) =>
          isActive ? styles.activeTab : styles.inactiveTab
        }
      >
        Все Посты
      </NavLink>

      <NavLink
        to={`/users/${id}/albums`}
        className={({ isActive }) =>
          isActive ? styles.activeTab : styles.inactiveTab
        }
      >
        Альбомы
      </NavLink>
      <NavLink
        to={`/users/${id}/todos`}
        className={({ isActive }) =>
          isActive ? styles.activeTab : styles.inactiveTab
        }
      >
        Задачи
      </NavLink>
      <NavLink
        to={`/users/${id}/posts`}
        className={({ isActive }) =>
          isActive ? styles.activeTab : styles.inactiveTab
        }
      >
        Посты
      </NavLink>
    </nav>
  );
}
