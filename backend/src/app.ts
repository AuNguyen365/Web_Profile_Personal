import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from '@/config/env';
import apiRoutes from '@/routes/index';
import { errorHandler } from '@/middleware/errorHandler';
import { Logger } from '@/utils/logger';

const app: Express = express();

// TODO: Setup security middleware (helmet)
// TODO: Setup CORS
// TODO: Setup body parser
// TODO: Setup request logging
// TODO: Setup API routes
// TODO: Setup 404 handler
// TODO: Setup error handler

export default app;
