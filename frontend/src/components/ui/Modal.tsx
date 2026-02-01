import React from "react";
import type { ModalProps } from "@/types/common.types";

/**
 * Reusable Modal component
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  children,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
}) => {
  if (!isOpen) return null;

  // TODO: Implement Modal
  // Render modal overlay with backdrop
  // Render modal dialog with title
  // Render children content
  // Render footer with cancel/confirm buttons
  // Close on backdrop click or cancel button
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{title}</h2>
        {children}
        <div className="modal-footer">
          <button onClick={onClose}>{cancelText}</button>
          {onConfirm && <button onClick={onConfirm}>{confirmText}</button>}
        </div>
      </div>
    </div>
  );
};

export default Modal;
