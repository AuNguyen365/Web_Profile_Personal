import { Router } from 'express';
import profileRoutes from '@/routes/profileRoutes';
import skillRoutes from '@/routes/skillRoutes';
import projectRoutes from '@/routes/projectRoutes';
import experienceRoutes from '@/routes/experienceRoutes';
import contactRoutes from '@/routes/contactRoutes';

const router = Router();

router.use('/profile', profileRoutes);
router.use('/skills', skillRoutes);
router.use('/projects', projectRoutes);
router.use('/experiences', experienceRoutes);
router.use('/contact', contactRoutes);

router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

export default router;
