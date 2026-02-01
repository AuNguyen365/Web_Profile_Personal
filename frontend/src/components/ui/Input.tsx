import React from "react";
import type { InputProps } from "@/types/common.types";

/**
 * Reusable Input component
 */
export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  ...props
}) => {
  // TODO: Implement Input
  // Render label if provided
  // Render input field with error styling if error
  // Render helper text below input
  return (
    <div>
      {label && <label>{label}</label>}
      <input {...props} />
      {error && <span className="error">{error}</span>}
      {helperText && <span className="helper">{helperText}</span>}
    </div>
  );
};

export default Input;
