'use client';

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateProject, useUpdateProject } from "@/hooks/useProjects";
import { createProjectSchema, type CreateProjectInput, type UpdateProjectInput } from "@/utils/validation";
import type { Project } from "@/types/api.types";

interface ProjectFormProps {
  initialData?: Project;
  onSuccess?: () => void;
}

/**
 * Project form component for creating/editing projects
 */
export const ProjectForm: React.FC<ProjectFormProps> = ({ initialData, onSuccess }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateProjectInput>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: initialData || {},
  });

  const { mutate: createProject } = useCreateProject();
  const { mutate: updateProject } = useUpdateProject();

  // TODO: Implement ProjectForm
  // Register form fields (title, description, image, technologies, github, demo)
  // Handle form submission for create or update
  // Show validation errors
  // Display success/error messages
  // Handle array input for technologies
  const onSubmit = (data: CreateProjectInput) => {
    if (initialData) {
      updateProject(initialData.id, data);
    } else {
      createProject(data);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <button type="submit">
        {initialData ? "Update Project" : "Create Project"}
      </button>
    </form>
  );
};

export default ProjectForm;
