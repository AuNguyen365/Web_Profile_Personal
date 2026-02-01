import { experienceRepository } from '@/repositories/experienceRepository';
import { CreateExperienceDTO, UpdateExperienceDTO } from '@/validators/experienceValidator';

export class ExperienceService {
  async getExperiencesByUser(userId: string) {
    // TODO: Implement getExperiencesByUser
  }

  async getExperienceById(id: string) {
    // TODO: Implement getExperienceById
  }

  async createExperience(userId: string, data: CreateExperienceDTO) {
    // TODO: Implement createExperience
  }

  async updateExperience(id: string, userId: string, data: UpdateExperienceDTO) {
    // TODO: Implement updateExperience
  }

  async deleteExperience(id: string, userId: string) {
    // TODO: Implement deleteExperience
  }
}

export const experienceService = new ExperienceService();
