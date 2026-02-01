import React from "react";
import type { CardProps } from "@/types/common.types";

/**
 * Reusable Card component
 */
export const Card: React.FC<CardProps> = ({
  title,
  children,
  className = "",
  footer,
}) => {
  // TODO: Implement Card
  // Render card container with shadow/border
  // Render title if provided
  // Render children content
  // Render footer if provided
  return (
    <div className={`card ${className}`}>
      {title && <h2>{title}</h2>}
      <div className="card-content">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Card;
