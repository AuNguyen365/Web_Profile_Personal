import { Router } from 'express';
import { profileController } from '@/controllers/profileController';
import { authMiddleware } from '@/middleware/authMiddleware';
import { validateBody } from '@/middleware/validationMiddleware';
import {
  createProfileSchema,
  updateProfileSchema,
} from '@/validators/profileValidator';

const router = Router();

// Protected routes
router.get('/', authMiddleware, profileController.getProfile);
router.post(
  '/',
  authMiddleware,
  validateBody(createProfileSchema),
  profileController.createProfile
);
router.put(
  '/',
  authMiddleware,
  validateBody(updateProfileSchema),
  profileController.updateProfile
);
router.delete('/', authMiddleware, profileController.deleteProfile);

export default router;
