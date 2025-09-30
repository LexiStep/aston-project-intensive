import { useState } from "react";

import ButtonModal from "../../../shared/ui/Button/ButtonModal";
import ButtonModalClose from "../../../shared/ui/Button/ButtonModalClose";
import Modal from "../../../shared/ui/Modal/Modal";

const AboutModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <>
      <ButtonModal onClick={openModal}>О проекте</ButtonModal>

      <Modal isOpen={isOpen} onClose={closeModal}>
        <Modal.Header>
          <h2>О проекте</h2>
          <ButtonModalClose onClick={closeModal}>×</ButtonModalClose>
        </Modal.Header>

        <Modal.Body>
          <p>Это модальное окно с информацией о проекте.</p>
        </Modal.Body>

        <Modal.Footer>
          <ButtonModal onClick={closeModal}>
            Закрыть еще можно тут :)
          </ButtonModal>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AboutModal;
