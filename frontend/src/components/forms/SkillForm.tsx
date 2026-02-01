'use client';

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateSkill, useUpdateSkill } from "@/hooks/useSkills";
import { createSkillSchema, type CreateSkillInput, type UpdateSkillInput } from "@/utils/validation";
import type { Skill } from "@/types/api.types";

interface SkillFormProps {
  initialData?: Skill;
  onSuccess?: () => void;
}

/**
 * Skill form component for creating/editing skills
 */
export const SkillForm: React.FC<SkillFormProps> = ({ initialData, onSuccess }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateSkillInput>({
    resolver: zodResolver(createSkillSchema),
    defaultValues: initialData || {},
  });

  const { mutate: createSkill } = useCreateSkill();
  const { mutate: updateSkill } = useUpdateSkill();

  // TODO: Implement SkillForm
  // Register form fields (name, level)
  // Handle form submission for create or update
  // Show validation errors
  // Display success/error messages
  // Create dropdown/select for level
  const onSubmit = (data: CreateSkillInput) => {
    if (initialData) {
      updateSkill(initialData.id, data);
    } else {
      createSkill(data);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <button type="submit">
        {initialData ? "Update Skill" : "Add Skill"}
      </button>
    </form>
  );
};

export default SkillForm;
