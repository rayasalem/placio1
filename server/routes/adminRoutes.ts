
import { Router } from 'express';
import * as adminController from '../controllers/adminController';
import { protect, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../../types';

const router = Router();

router.use(protect, authorize(UserRole.ADMIN));

router.get('/stats', adminController.getSystemStats);
router.get('/users', adminController.getAllUsersWithCounts);
router.patch('/users/:id/status', adminController.toggleUserStatus);
router.get('/logs', adminController.getAdminLogs);

export default router;
