import Header from "../../widgets/LayoutHeader/Header/Header";
import { PostsList } from "../../widgets/PostList/PostList";

import styles from "./MainLayout.module.css";

function MainLayout() {
  return (
    <div className={styles.container}>
      <Header />
      <PostsList />
    </div>
  );
}

export default MainLayout;
