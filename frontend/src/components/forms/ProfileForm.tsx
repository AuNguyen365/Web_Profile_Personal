'use client';

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateProfile } from "@/hooks/useProfile";
import { createProfileSchema, type CreateProfileInput, type UpdateProfileInput } from "@/utils/validation";
import type { Profile } from "@/types/api.types";

interface ProfileFormProps {
  initialData?: Profile;
  onSuccess?: () => void;
}

/**
 * Profile form component for creating/editing profile
 */
export const ProfileForm: React.FC<ProfileFormProps> = ({ initialData, onSuccess }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateProfileInput>({
    resolver: zodResolver(createProfileSchema),
    defaultValues: initialData || {},
  });

  const { mutate: updateProfile } = useUpdateProfile();

  // TODO: Implement ProfileForm
  // Register form fields (fullName, title, bio, avatar, phone, location, github, linkedin, twitter)
  // Handle form submission
  // Show validation errors
  // Display success/error messages
  // Handle URL inputs for social links
  const onSubmit = (data: CreateProfileInput) => {
    updateProfile(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <button type="submit">Save Profile</button>
    </form>
  );
};

export default ProfileForm;
