import jwt from 'jsonwebtoken';
import { env } from '@/config/env';

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

export class JwtService {
  static generateToken(payload: JwtPayload): string {
    // TODO: Implement generateToken
  }

  static generateRefreshToken(payload: JwtPayload): string {
    // TODO: Implement generateRefreshToken
  }

  static verifyToken(token: string): JwtPayload {
    // TODO: Implement verifyToken
  }

  static decodeToken(token: string): JwtPayload | null {
    // TODO: Implement decodeToken
  }
}
