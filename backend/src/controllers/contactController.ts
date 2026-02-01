import { Request, Response } from 'express';
import { contactService } from '@/services/contactService';
import { ResponseHandler } from '@/utils/response';
import { MESSAGES } from '@/config/constants';

export class ContactController {
  async getMessages(req: Request, res: Response) {
    // TODO: Implement getMessages
  }

  async getMessageById(req: Request, res: Response) {
    // TODO: Implement getMessageById
  }

  async createMessage(req: Request, res: Response) {
    // TODO: Implement createMessage
  }

  async deleteMessage(req: Request, res: Response) {
    // TODO: Implement deleteMessage
  }
}

export const contactController = new ContactController();
