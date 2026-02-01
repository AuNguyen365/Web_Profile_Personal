import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { experienceService } from "@/services/experienceService";
import type { Experience } from "@/types/api.types";
import type {
  CreateExperienceInput,
  UpdateExperienceInput,
} from "@/utils/validation";

const EXPERIENCE_QUERY_KEY = ["experience"];

/**
 * Hook to fetch user experience
 */
export const useExperience = () => {
  // TODO: Implement useExperience
  // Use useQuery to fetch user experience
  return {
    experience: [] as Experience[],
    isLoading: false,
    error: null as Error | null,
  };
};

/**
 * Hook to fetch experience by user ID
 */
export const useExperienceByUserId = (userId: string) => {
  // TODO: Implement useExperienceByUserId
  // Use useQuery to fetch experience by userId
  return {
    experience: [] as Experience[],
    isLoading: false,
    error: null as Error | null,
  };
};

/**
 * Hook to create experience
 */
export const useCreateExperience = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useCreateExperience
  // Use useMutation to create experience
  // Invalidate experience query on success
  return {
    mutate: (data: CreateExperienceInput) => {},
    isPending: false,
    error: null as Error | null,
  };
};

/**
 * Hook to update experience
 */
export const useUpdateExperience = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useUpdateExperience
  // Use useMutation to update experience
  // Invalidate experience query on success
  return {
    mutate: (id: string, data: UpdateExperienceInput) => {},
    isPending: false,
    error: null as Error | null,
  };
};

/**
 * Hook to delete experience
 */
export const useDeleteExperience = () => {
  const queryClient = useQueryClient();

  // TODO: Implement useDeleteExperience
  // Use useMutation to delete experience
  // Invalidate experience query on success
  return {
    mutate: (id: string) => {},
    isPending: false,
    error: null as Error | null,
  };
};
