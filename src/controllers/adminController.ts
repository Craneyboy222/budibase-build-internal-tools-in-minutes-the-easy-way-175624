import express, { Request, Response, NextFunction } from 'express';
import { AdminService } from '../services/adminService';

const router = express.Router();

// Admin dashboard
router.get('/dashboard', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const dashboardData = await AdminService.getDashboardData();
    res.status(200).json(dashboardData);
  } catch (error) {
    next(error);
  }
});

export default router;
