import { prisma } from '@/config/database';

export class SkillRepository {
  async findByUserId(userId: string) {
    // TODO: Implement findByUserId
  }

  async findById(id: string) {
    // TODO: Implement findById
  }

  async create(data: any) {
    // TODO: Implement create
  }

  async update(id: string, data: any) {
    // TODO: Implement update
  }

  async delete(id: string) {
    // TODO: Implement delete
  }

  async deleteMany(ids: string[]) {
    // TODO: Implement deleteMany
  }
}

export const skillRepository = new SkillRepository();
