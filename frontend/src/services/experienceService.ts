import { apiClient } from "@/lib/axios";
import type { Experience } from "@/types/api.types";
import type {
  CreateExperienceInput,
  UpdateExperienceInput,
} from "@/utils/validation";

/**
 * Experience service for API calls
 */
export const experienceService = {
  /**
   * Get experiences for current user
   */
  getUserExperience: async (): Promise<Experience[]> => {
    // TODO: Implement getUserExperience
    // GET /experience
    return [];
  },

  /**
   * Get experiences by user ID
   */
  getExperienceByUserId: async (userId: string): Promise<Experience[]> => {
    // TODO: Implement getExperienceByUserId
    // GET /experience/user/:userId
    return [];
  },

  /**
   * Get experience by ID
   */
  getExperienceById: async (id: string): Promise<Experience> => {
    // TODO: Implement getExperienceById
    // GET /experience/:id
    return {} as Experience;
  },

  /**
   * Create new experience
   */
  createExperience: async (
    data: CreateExperienceInput
  ): Promise<Experience> => {
    // TODO: Implement createExperience
    // POST /experience
    return {} as Experience;
  },

  /**
   * Update experience
   */
  updateExperience: async (
    id: string,
    data: UpdateExperienceInput
  ): Promise<Experience> => {
    // TODO: Implement updateExperience
    // PUT /experience/:id
    return {} as Experience;
  },

  /**
   * Delete experience
   */
  deleteExperience: async (id: string): Promise<void> => {
    // TODO: Implement deleteExperience
    // DELETE /experience/:id
  },
};
