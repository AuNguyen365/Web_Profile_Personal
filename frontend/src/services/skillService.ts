import { apiClient } from "@/lib/axios";
import type { Skill } from "@/types/api.types";
import type { CreateSkillInput, UpdateSkillInput } from "@/utils/validation";

/**
 * Skill service for API calls
 */
export const skillService = {
  /**
   * Get skills for current user
   */
  getUserSkills: async (): Promise<Skill[]> => {
    // TODO: Implement getUserSkills
    // GET /skills
    return [];
  },

  /**
   * Get skills by user ID
   */
  getSkillsByUserId: async (userId: string): Promise<Skill[]> => {
    // TODO: Implement getSkillsByUserId
    // GET /skills/user/:userId
    return [];
  },

  /**
   * Get skill by ID
   */
  getSkillById: async (id: string): Promise<Skill> => {
    // TODO: Implement getSkillById
    // GET /skills/:id
    return {} as Skill;
  },

  /**
   * Create new skill
   */
  createSkill: async (data: CreateSkillInput): Promise<Skill> => {
    // TODO: Implement createSkill
    // POST /skills
    return {} as Skill;
  },

  /**
   * Update skill
   */
  updateSkill: async (id: string, data: UpdateSkillInput): Promise<Skill> => {
    // TODO: Implement updateSkill
    // PUT /skills/:id
    return {} as Skill;
  },

  /**
   * Delete skill
   */
  deleteSkill: async (id: string): Promise<void> => {
    // TODO: Implement deleteSkill
    // DELETE /skills/:id
  },
};
