'use client';

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateExperience, useUpdateExperience } from "@/hooks/useExperience";
import { createExperienceSchema, type CreateExperienceInput, type UpdateExperienceInput } from "@/utils/validation";
import type { Experience } from "@/types/api.types";

interface ExperienceFormProps {
  initialData?: Experience;
  onSuccess?: () => void;
}

/**
 * Experience form component for creating/editing experience
 */
export const ExperienceForm: React.FC<ExperienceFormProps> = ({ initialData, onSuccess }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateExperienceInput>({
    resolver: zodResolver(createExperienceSchema),
    defaultValues: initialData || {},
  });

  const { mutate: createExperience } = useCreateExperience();
  const { mutate: updateExperience } = useUpdateExperience();

  // TODO: Implement ExperienceForm
  // Register form fields (company, position, startDate, endDate, description)
  // Handle form submission for create or update
  // Show validation errors
  // Display success/error messages
  // Handle date input
  const onSubmit = (data: CreateExperienceInput) => {
    if (initialData) {
      updateExperience(initialData.id, data);
    } else {
      createExperience(data);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <button type="submit">
        {initialData ? "Update Experience" : "Add Experience"}
      </button>
    </form>
  );
};

export default ExperienceForm;
