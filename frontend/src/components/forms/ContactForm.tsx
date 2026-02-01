'use client';

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSendMessage } from "@/hooks/useContactMessages";
import { contactFormSchema, type ContactFormInput } from "@/utils/validation";

interface ContactFormProps {
  onSuccess?: () => void;
}

/**
 * Contact form component
 */
export const ContactForm: React.FC<ContactFormProps> = ({ onSuccess }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
  });

  const { mutate: sendMessage, isPending } = useSendMessage();

  // TODO: Implement ContactForm
  // Register form fields (name, email, message)
  // Handle form submission
  // Show validation errors
  // Display success message
  // Reset form after submission
  return (
    <form onSubmit={handleSubmit((data) => sendMessage(data))}>
      <input {...register("name")} placeholder="Your Name" />
      {errors.name && <p>{errors.name.message}</p>}
      
      <input {...register("email")} placeholder="Your Email" />
      {errors.email && <p>{errors.email.message}</p>}
      
      <textarea {...register("message")} placeholder="Your Message" />
      {errors.message && <p>{errors.message.message}</p>}
      
      <button type="submit" disabled={isPending}>
        {isPending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default ContactForm;
