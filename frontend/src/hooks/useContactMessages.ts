import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { contactService } from "@/services/contactService";
import type { ContactMessage } from "@/types/api.types";
import type { ContactFormInput } from "@/utils/validation";

const CONTACT_MESSAGES_QUERY_KEY = ["contact", "messages"];

/**
 * Hook to fetch all contact messages (admin only)
 */
export const useContactMessages = () => {
  // TODO: Implement useContactMessages
  // Use useQuery to fetch all contact messages
  return {
    messages: [] as ContactMessage[],
    isLoading: false,
    error: null as Error | null,
  };
};

/**
 * Hook to send contact message
 */
export const useSendMessage = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useSendMessage
  // Use useMutation to send message
  // Optionally invalidate messages query on success
  return {
    mutate: (data: ContactFormInput) => {},
    isPending: false,
    error: null as Error | null,
  };
};

/**
 * Hook to delete contact message (admin only)
 */
export const useDeleteMessage = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useDeleteMessage
  // Use useMutation to delete message
  // Invalidate messages query on success
  return {
    mutate: (id: string) => {},
    isPending: false,
    error: null as Error | null,
  };
};
