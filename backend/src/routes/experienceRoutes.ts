import { Router } from 'express';
import { experienceController } from '@/controllers/experienceController';
import { authMiddleware } from '@/middleware/authMiddleware';
import { validateBody } from '@/middleware/validationMiddleware';
import {
  createExperienceSchema,
  updateExperienceSchema,
} from '@/validators/experienceValidator';

const router = Router();

// Protected routes
router.get('/', authMiddleware, experienceController.getExperiencesByUser);
router.post(
  '/',
  authMiddleware,
  validateBody(createExperienceSchema),
  experienceController.createExperience
);
router.put(
  '/:id',
  authMiddleware,
  validateBody(updateExperienceSchema),
  experienceController.updateExperience
);
router.delete('/:id', authMiddleware, experienceController.deleteExperience);

export default router;
