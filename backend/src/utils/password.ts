import bcrypt from 'bcryptjs';
import { env } from '@/config/env';

export class PasswordService {
  static async hash(password: string): Promise<string> {
    // TODO: Implement hash
  }

  static async compare(password: string, hash: string): Promise<boolean> {
    // TODO: Implement compare
  }
}
