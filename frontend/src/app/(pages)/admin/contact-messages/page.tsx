'use client';

import React from "react";
import { useContactMessages } from "@/hooks/useContactMessages";
import { Message } from "@/components/common/Message";

/**
 * Admin contact messages page
 */
export default function AdminMessagesPage() {
  const { messages, isLoading } = useContactMessages();

  // TODO: Implement AdminMessagesPage
  // Display all contact messages
  // Show delete option
  // Display sender info and date
  // Add reply functionality
  // Mark as read/unread
  return (
    <div className="admin-messages">
      <h1>Contact Messages</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="messages-list">
          {messages?.map((message) => (
            <Message key={message.id} message={message} isAdmin />
          ))}
        </div>
      )}
    </div>
  );
}
