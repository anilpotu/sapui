import express from 'express';
import authRoutes from './authRoutes.js';
import identityRoutes from './identityRoutes.js';
import healthRoutes from './healthRoutes.js';
import financeRoutes from './financeRoutes.js';
import socialRoutes from './socialRoutes.js';
import securityRoutes from './securityRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import employmentRoutes from './employmentRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/identity', identityRoutes);
router.use('/health', healthRoutes);
router.use('/finance', financeRoutes);
router.use('/social', socialRoutes);
router.use('/security', securityRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/employment-education', employmentRoutes);

export default router;
