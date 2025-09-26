import { useState } from "react";

import Button from "../../../shared/ui/Button/ButtonModal";
import Modal from "../../../shared/ui/Modal/Modal";

const AboutModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>О проекте</Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <p>Это модальное окно с информацией о проекте.</p>
      </Modal>
    </>
  );
};

export default AboutModal;
