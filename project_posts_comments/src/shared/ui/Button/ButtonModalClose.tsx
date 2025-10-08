import type { MouseEventHandler, ReactNode } from "react";
import { useTheme } from "../../lib/theme/useTheme";
import styles from "./ButtonModalClose.module.css";

interface ButtonProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

function Button({ children, onClick }: ButtonProps) {
  const { theme } = useTheme();

  return (
    <button
      className={`${styles.btnClose} ${
        theme === "dark" ? styles.darkMode : ""
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
