import { Router } from 'express';
import { projectController } from '@/controllers/projectController';
import { authMiddleware, optionalAuthMiddleware } from '@/middleware/authMiddleware';
import { validateBody } from '@/middleware/validationMiddleware';
import {
  createProjectSchema,
  updateProjectSchema,
} from '@/validators/projectValidator';

const router = Router();

// Public routes
router.get('/', optionalAuthMiddleware, projectController.getAllProjects);
router.get('/:id', projectController.getProjectById);

// Protected routes
router.post(
  '/',
  authMiddleware,
  validateBody(createProjectSchema),
  projectController.createProject
);
router.put(
  '/:id',
  authMiddleware,
  validateBody(updateProjectSchema),
  projectController.updateProject
);
router.delete('/:id', authMiddleware, projectController.deleteProject);

// User's projects
router.get('/user/my-projects', authMiddleware, projectController.getProjectsByUser);

export default router;
