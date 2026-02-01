import { Request, Response } from 'express';
import { skillService } from '@/services/skillService';
import { ResponseHandler } from '@/utils/response';
import { MESSAGES } from '@/config/constants';

export class SkillController {
  async getSkillsByUser(req: Request, res: Response) {
    // TODO: Implement getSkillsByUser
  }

  async createSkill(req: Request, res: Response) {
    // TODO: Implement createSkill
  }

  async updateSkill(req: Request, res: Response) {
    // TODO: Implement updateSkill
  }

  async deleteSkill(req: Request, res: Response) {
    // TODO: Implement deleteSkill
  }
}

export const skillController = new SkillController();
