import { Router } from 'express';
import { contactController } from '@/controllers/contactController';
import { authMiddleware } from '@/middleware/authMiddleware';
import { validateBody } from '@/middleware/validationMiddleware';
import { createContactSchema } from '@/validators/contactValidator';

const router = Router();

// Public route - create message
router.post(
  '/',
  validateBody(createContactSchema),
  contactController.createMessage
);

// Protected routes - admin only
router.get('/', authMiddleware, contactController.getMessages);
router.get('/:id', authMiddleware, contactController.getMessageById);
router.delete('/:id', authMiddleware, contactController.deleteMessage);

export default router;
