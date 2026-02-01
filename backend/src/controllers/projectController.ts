import { Request, Response } from 'express';
import { projectService } from '@/services/projectService';
import { ResponseHandler } from '@/utils/response';
import { MESSAGES } from '@/config/constants';

export class ProjectController {
  async getAllProjects(req: Request, res: Response) {
    // TODO: Implement getAllProjects
  }

  async getProjectsByUser(req: Request, res: Response) {
    // TODO: Implement getProjectsByUser
  }

  async getProjectById(req: Request, res: Response) {
    // TODO: Implement getProjectById
  }

  async createProject(req: Request, res: Response) {
    // TODO: Implement createProject
  }

  async updateProject(req: Request, res: Response) {
    // TODO: Implement updateProject
  }

  async deleteProject(req: Request, res: Response) {
    // TODO: Implement deleteProject
  }
}

export const projectController = new ProjectController();
