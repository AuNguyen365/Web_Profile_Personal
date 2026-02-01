import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/utils/errors';
import { Logger } from '@/utils/logger';
import { HTTP_STATUS } from '@/config/constants';

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // TODO: Implement errorHandler middleware
};
