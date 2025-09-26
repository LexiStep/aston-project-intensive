import React, { useEffect, useRef, type ReactNode } from "react";
import ReactDOM from "react-dom";
import styles from "./Modal.module.css";
import { useTheme } from "../../lib/theme/useTheme";

const modalRoot = document.getElementById("modal-root");

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  const overlayRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    // Escape для закрытия
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    //clear useEffect
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !modalRoot) return null;

  const onOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  return ReactDOM.createPortal(
    <div className={styles.overlay} ref={overlayRef} onClick={onOverlayClick}>
      <div
        className={`${styles.modalContent} ${
          theme === "dark" ? styles.darkMode : ""
        }`}
      >
        <button
          className={`${styles.closeBtn} ${
            theme === "dark" ? styles.darkMode : ""
          }`}
          onClick={onClose}
        >
          ×
        </button>
        <h2 id="modal-title">О проекте</h2>
        <div>{children}</div>
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;
