import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectService } from "@/services/projectService";
import type { Project } from "@/types/api.types";
import type { CreateProjectInput, UpdateProjectInput } from "@/utils/validation";

const PROJECTS_QUERY_KEY = ["projects"];
const USER_PROJECTS_QUERY_KEY = ["projects", "user"];

/**
 * Hook to fetch all public projects
 */
export const useProjects = () => {
  // TODO: Implement useProjects
  // Use useQuery to fetch all projects
  return {
    projects: [] as Project[],
    isLoading: false,
    error: null as Error | null,
  };
};

/**
 * Hook to fetch user's projects
 */
export const useUserProjects = () => {
  // TODO: Implement useUserProjects
  // Use useQuery to fetch user projects
  return {
    projects: [] as Project[],
    isLoading: false,
    error: null as Error | null,
  };
};

/**
 * Hook to fetch project by ID
 */
export const useProject = (id: string) => {
  // TODO: Implement useProject
  // Use useQuery to fetch project by id
  return {
    project: null as Project | null,
    isLoading: false,
    error: null as Error | null,
  };
};

/**
 * Hook to create project
 */
export const useCreateProject = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useCreateProject
  // Use useMutation to create project
  // Invalidate user projects query on success
  return {
    mutate: (data: CreateProjectInput) => {},
    isPending: false,
    error: null as Error | null,
  };
};

/**
 * Hook to update project
 */
export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useUpdateProject
  // Use useMutation to update project
  // Invalidate related queries on success
  return {
    mutate: (id: string, data: UpdateProjectInput) => {},
    isPending: false,
    error: null as Error | null,
  };
};

/**
 * Hook to delete project
 */
export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useDeleteProject
  // Use useMutation to delete project
  // Invalidate user projects query on success
  return {
    mutate: (id: string) => {},
    isPending: false,
    error: null as Error | null,
  };
};
