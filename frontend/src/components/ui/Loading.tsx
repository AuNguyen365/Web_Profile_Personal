import React from "react";

/**
 * Loading spinner component
 */
export const Loading: React.FC<{ size?: "sm" | "md" | "lg" }> = ({
  size = "md",
}) => {
  // TODO: Implement Loading
  // Create animated spinner based on size
  return <div className={`spinner spinner-${size}`} />;
};

export default Loading;
