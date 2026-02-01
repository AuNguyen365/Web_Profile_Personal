import { Router } from 'express';
import { skillController } from '@/controllers/skillController';
import { authMiddleware } from '@/middleware/authMiddleware';
import { validateBody } from '@/middleware/validationMiddleware';
import {
  createSkillSchema,
  updateSkillSchema,
} from '@/validators/skillValidator';

const router = Router();

// Protected routes
router.get('/', authMiddleware, skillController.getSkillsByUser);
router.post(
  '/',
  authMiddleware,
  validateBody(createSkillSchema),
  skillController.createSkill
);
router.put(
  '/:id',
  authMiddleware,
  validateBody(updateSkillSchema),
  skillController.updateSkill
);
router.delete('/:id', authMiddleware, skillController.deleteSkill);

export default router;
