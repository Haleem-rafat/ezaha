import React from "react";
import { Modal } from "semantic-ui-react";

const AnimatedModal = ({
  isOpen,
  onClose,
  children,
  size = "mini",
  className = "scale-in",
  centered = false,
  ...props
}) => {
  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      size={size}
      className={className}
      centered={centered}
      // closeOnEscape={false}
      // closeOnDimmerClick={false}
      {...props}
    >
      {children}
    </Modal>
  );
};

export default AnimatedModal;
