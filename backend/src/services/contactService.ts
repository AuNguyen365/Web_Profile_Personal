import { contactRepository } from '@/repositories/contactRepository';
import { CreateContactDTO } from '@/validators/contactValidator';

export class ContactService {
  async getMessages() {
    // TODO: Implement getMessages
  }

  async getMessageById(id: string) {
    // TODO: Implement getMessageById
  }

  async createMessage(data: CreateContactDTO) {
    // TODO: Implement createMessage
  }

  async deleteMessage(id: string) {
    // TODO: Implement deleteMessage
  }
}

export const contactService = new ContactService();
