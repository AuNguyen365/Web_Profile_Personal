import { prisma } from '@/config/database';

export class ProfileRepository {
  async findByUserId(userId: string) {
    // TODO: Implement findByUserId
  }

  async create(data: any) {
    // TODO: Implement create
  }

  async update(userId: string, data: any) {
    // TODO: Implement update
  }

  async delete(userId: string) {
    // TODO: Implement delete
  }
}

export const profileRepository = new ProfileRepository();
