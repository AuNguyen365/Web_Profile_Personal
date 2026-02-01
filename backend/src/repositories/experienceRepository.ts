import { prisma } from '@/config/database';

export class ExperienceRepository {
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
}

export const experienceRepository = new ExperienceRepository();
