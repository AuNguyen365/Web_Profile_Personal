import { apiClient } from "@/lib/axios";
import type { ContactMessage } from "@/types/api.types";
import type { ContactFormInput } from "@/utils/validation";

/**
 * Contact service for API calls
 */
export const contactService = {
  /**
   * Get all contact messages (admin only)
   */
  getMessages: async (): Promise<ContactMessage[]> => {
    // TODO: Implement getMessages
    // GET /contact
    return [];
  },

  /**
   * Get message by ID (admin only)
   */
  getMessageById: async (id: string): Promise<ContactMessage> => {
    // TODO: Implement getMessageById
    // GET /contact/messages/:id
    return {} as ContactMessage;
  },

  /**
   * Send contact message (public)
   */
  sendMessage: async (data: ContactFormInput): Promise<ContactMessage> => {
    // TODO: Implement sendMessage
    // POST /contact
    return {} as ContactMessage;
  },

  /**
   * Delete message (admin only)
   */
  deleteMessage: async (id: string): Promise<void> => {
    // TODO: Implement deleteMessage
    // DELETE /contact/messages/:id
  },
};
