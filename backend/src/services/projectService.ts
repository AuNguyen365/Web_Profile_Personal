import { projectRepository } from '@/repositories/projectRepository';
import { CreateProjectDTO, UpdateProjectDTO } from '@/validators/projectValidator';

export class ProjectService {
  async getAllProjects() {
    // TODO: Implement getAllProjects
  }

  async getProjectsByUser(userId: string) {
    // TODO: Implement getProjectsByUser
  }

  async getProjectById(id: string) {
    // TODO: Implement getProjectById
  }

  async createProject(userId: string, data: CreateProjectDTO) {
    // TODO: Implement createProject
  }

  async updateProject(id: string, userId: string, data: UpdateProjectDTO) {
    // TODO: Implement updateProject
  }

  async deleteProject(id: string, userId: string) {
    // TODO: Implement deleteProject
  }
}

export const projectService = new ProjectService();
