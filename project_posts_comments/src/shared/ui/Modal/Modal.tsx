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

interface CompoundSubcomponentProps {
  children: ReactNode;
}

const ModalHeader = ({ children }: CompoundSubcomponentProps) => (
  <div className={styles.modalHeader}>{children}</div>
);

const ModalBody = ({ children }: CompoundSubcomponentProps) => (
  <div className={styles.modalBody}>{children}</div>
);

const ModalFooter = ({ children }: CompoundSubcomponentProps) => (
  <div className={styles.modalFooter}>{children}</div>
);

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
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
        {children}
      </div>
    </div>,
    modalRoot
  );
};

Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export default Modal;
