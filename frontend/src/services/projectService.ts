import { apiClient } from "@/lib/axios";
import type { Project } from "@/types/api.types";
import type { CreateProjectInput, UpdateProjectInput } from "@/utils/validation";

/**
 * Project service for API calls
 */
export const projectService = {
  /**
   * Get all public projects
   */
  getAllProjects: async (): Promise<Project[]> => {
    // TODO: Implement getAllProjects
    // GET /projects/all
    return [];
  },

  /**
   * Get projects for current user
   */
  getUserProjects: async (): Promise<Project[]> => {
    // TODO: Implement getUserProjects
    // GET /projects/user/my-projects
    return [];
  },

  /**
   * Get project by ID
   */
  getProjectById: async (id: string): Promise<Project> => {
    // TODO: Implement getProjectById
    // GET /projects/:id
    return {} as Project;
  },

  /**
   * Get projects by user ID
   */
  getProjectsByUserId: async (userId: string): Promise<Project[]> => {
    // TODO: Implement getProjectsByUserId
    // GET /projects/user/:userId
    return [];
  },

  /**
   * Create new project
   */
  createProject: async (data: CreateProjectInput): Promise<Project> => {
    // TODO: Implement createProject
    // POST /projects
    return {} as Project;
  },

  /**
   * Update project
   */
  updateProject: async (id: string, data: UpdateProjectInput): Promise<Project> => {
    // TODO: Implement updateProject
    // PUT /projects/:id
    return {} as Project;
  },

  /**
   * Delete project
   */
  deleteProject: async (id: string): Promise<void> => {
    // TODO: Implement deleteProject
    // DELETE /projects/:id
  },
};
