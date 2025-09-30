import { useEffect, useState } from "react";
import CommentList from "../../widgets/CommentList/ui/CommentList";
import Header from "../../widgets/LayoutHeader/Header/Header";
import PostsListWithLoading from "../../widgets/PostList/PostList";

import styles from "./MainLayout.module.css";

function MainLayout() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.containerPostComment}>
        <PostsListWithLoading isLoading={loading} />
        <CommentList />
      </div>
    </div>
  );
}

export default MainLayout;
