import Header from "../../widgets/LayoutHeader/Header/Header";

import styles from "./MainLayout.module.css";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className={styles.container}>
      <Header />

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
