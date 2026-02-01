import { Request, Response } from 'express';
import { profileService } from '@/services/profileService';
import { ResponseHandler } from '@/utils/response';
import { MESSAGES } from '@/config/constants';

export class ProfileController {
  async getProfile(req: Request, res: Response) {
    // TODO: Implement getProfile
  }

  async createProfile(req: Request, res: Response) {
    // TODO: Implement createProfile
  }

  async updateProfile(req: Request, res: Response) {
    // TODO: Implement updateProfile
  }

  async deleteProfile(req: Request, res: Response) {
    // TODO: Implement deleteProfile
  }
}

export const profileController = new ProfileController();
