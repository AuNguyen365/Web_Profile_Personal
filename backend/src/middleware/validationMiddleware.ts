import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { ResponseHandler } from '@/utils/response';

export const validateBody = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // TODO: Implement validateBody middleware
  };
};

export const validateParams = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // TODO: Implement validateParams middleware
  };
};

export const validateQuery = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // TODO: Implement validateQuery middleware
  };
};
