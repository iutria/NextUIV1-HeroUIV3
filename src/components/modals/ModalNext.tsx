import { Button, Modal, Text } from "@nextui-org/react";
import { useState } from "react";



export const ModalNext = () => {
  
    const [visible, setVisible] = useState(false);

  return <>
    <Button onClick={() => setVisible(true)}>Open Modal</Button>
  
    <Modal
      closeButton
      width="70%"
      aria-labelledby="modal-title"
      open={visible}
      blur
      onClose={() => setVisible(false)}
    >
      <Modal.Header justify="center">
        <Text h2>Title</Text>
      </Modal.Header>
      <Modal.Body></Modal.Body>
    </Modal>
  </>
};
