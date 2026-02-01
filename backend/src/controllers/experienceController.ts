import { Request, Response } from 'express';
import { experienceService } from '@/services/experienceService';
import { ResponseHandler } from '@/utils/response';
import { MESSAGES } from '@/config/constants';

export class ExperienceController {
  async getExperiencesByUser(req: Request, res: Response) {
    // TODO: Implement getExperiencesByUser
  }

  async createExperience(req: Request, res: Response) {
    // TODO: Implement createExperience
  }

  async updateExperience(req: Request, res: Response) {
    // TODO: Implement updateExperience
  }

  async deleteExperience(req: Request, res: Response) {
    // TODO: Implement deleteExperience
  }
}

export const experienceController = new ExperienceController();
