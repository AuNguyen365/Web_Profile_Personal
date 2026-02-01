import { prisma } from '@/config/database';

export class ContactRepository {
  async findAll() {
    // TODO: Implement findAll
  }

  async findById(id: string) {
    // TODO: Implement findById
  }

  async create(data: any) {
    // TODO: Implement create
  }

  async delete(id: string) {
    // TODO: Implement delete
  }
}

export const contactRepository = new ContactRepository();
