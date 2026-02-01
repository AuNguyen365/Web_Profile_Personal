import React from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  onClose?: () => void;
  duration?: number;
}

/**
 * Toast notification component
 */
export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  onClose,
  duration = 3000,
}) => {
  // TODO: Implement Toast
  // Auto close after duration
  // Render toast with type-specific styling
  // Show close button
  return <div className={`toast toast-${type}`}>{message}</div>;
};

export default Toast;
