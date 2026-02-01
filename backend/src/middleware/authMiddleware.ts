import { Request, Response, NextFunction } from 'express';
import { JwtService } from '@/utils/jwt';
import { UnauthorizedError } from '@/utils/errors';

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // TODO: Implement authMiddleware
};

export const optionalAuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // TODO: Implement optionalAuthMiddleware
};
