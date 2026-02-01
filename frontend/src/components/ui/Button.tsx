import React from "react";
import type { ButtonProps } from "@/types/common.types";

/**
 * Reusable Button component
 */
export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  children,
  disabled,
  ...props
}) => {
  // TODO: Implement Button
  // Apply variant and size classes
  // Show loading spinner when isLoading
  // Handle disabled state
  return (
    <button disabled={disabled || isLoading} {...props}>
      {children}
    </button>
  );
};

export default Button;
