'use client';

import React from "react";
import type { ContactMessage } from "@/types/api.types";

interface MessageProps {
  message: ContactMessage;
  onDelete?: (id: string) => void;
  isAdmin?: boolean;
}

/**
 * Contact message component
 */
export const Message: React.FC<MessageProps> = ({
  message,
  onDelete,
  isAdmin,
}) => {
  // TODO: Implement Message
  // Display sender name and email
  // Show message content
  // Display timestamp
  // Add delete button if isAdmin
  // Add reply functionality
  return (
    <div className="message">
      <div className="message-header">
        <h4>{message.name}</h4>
        <span className="email">{message.email}</span>
      </div>
      <p className="content">{message.message}</p>
      <p className="date">{new Date(message.createdAt).toLocaleString()}</p>
      {isAdmin && (
        <button onClick={() => onDelete?.(message.id)} className="delete-btn">
          Delete
        </button>
      )}
    </div>
  );
};

export default Message;
