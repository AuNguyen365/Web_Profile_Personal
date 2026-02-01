import { Response } from 'express';
import { ApiResponse } from '@/types/common.types';
import { HTTP_STATUS } from '@/config/constants';

export class ResponseHandler {
  static success<T>(
    res: Response,
    data: T,
    message: string = 'Success',
    statusCode: number = HTTP_STATUS.OK,
  ): Response<ApiResponse<T>> {
    // TODO: Implement success response handler
  }

  static error(
    res: Response,
    message: string = 'Error',
    statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    error?: any,
  ): Response<ApiResponse> {
    // TODO: Implement error response handler
  }

  static created<T>(
    res: Response,
    data: T,
    message: string = 'Resource created successfully',
  ): Response<ApiResponse<T>> {
    // TODO: Implement created response handler
  }

  static notFound(
    res: Response,
    message: string = 'Resource not found',
  ): Response<ApiResponse> {
    // TODO: Implement notFound response handler
  }

  static unauthorized(
    res: Response,
    message: string = 'Unauthorized access',
  ): Response<ApiResponse> {
    // TODO: Implement unauthorized response handler
  }

  static validationError(
    res: Response,
    errors: any,
    message: string = 'Validation failed',
  ): Response<ApiResponse> {
    // TODO: Implement validationError response handler
  }
}
