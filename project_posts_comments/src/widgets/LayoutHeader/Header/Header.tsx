import AboutModal from "../../../features/AboutModal/ui/AboutModal";
import ThemeSwitcher from "../../../features/ThemeSwitcher/ui/ThemeSwitcher";
import { UserTabs } from "../../UserTabs/UserTabs";

import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.header}>
      <UserTabs />
      <AboutModal />
      <ThemeSwitcher />
    </div>
  );
}

export default Header;
