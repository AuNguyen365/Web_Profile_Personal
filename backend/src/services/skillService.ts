import { skillRepository } from '@/repositories/skillRepository';
import { CreateSkillDTO, UpdateSkillDTO } from '@/validators/skillValidator';

export class SkillService {
  async getSkillsByUser(userId: string) {
    // TODO: Implement getSkillsByUser
  }

  async getSkillById(id: string) {
    // TODO: Implement getSkillById
  }

  async createSkill(userId: string, data: CreateSkillDTO) {
    // TODO: Implement createSkill
  }

  async updateSkill(id: string, data: UpdateSkillDTO) {
    // TODO: Implement updateSkill
  }

  async deleteSkill(id: string) {
    // TODO: Implement deleteSkill
  }

  async deleteAllSkillsByUser(userId: string) {
    // TODO: Implement deleteAllSkillsByUser
  }
}

export const skillService = new SkillService();
