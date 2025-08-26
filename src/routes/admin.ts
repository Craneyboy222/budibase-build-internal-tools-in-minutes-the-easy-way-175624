import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/authMiddleware';
import { User, Role, Application } from '../models';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for authentication and authorization
router.use(verifyAdminToken);

// Error handling middleware
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Validation error handler
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin route to get all users
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
});

// Admin route to update user roles
router.put('/users/:id/role', 
  [param('id').isUUID(), body('roleId').isUUID()], 
  validate, 
  async (req: Request, res: Response) => {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      const role = await Role.findByPk(req.body.roleId);
      if (!role) {
        return res.status(404).json({ error: 'Role not found' });
      }
      await user.setRole(role);
      res.status(200).json({ message: 'User role updated successfully' });
    } catch (error) {
      logger.error(error.message);
      res.status(500).json({ error: 'Failed to update user role' });
    }
  }
);

// Admin route to manage applications
router.get('/applications', async (req: Request, res: Response) => {
  try {
    const applications = await Application.findAll();
    res.json(applications);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ error: 'Failed to retrieve applications' });
  }
});

// Admin route to delete an application
router.delete('/applications/:id', 
  [param('id').isUUID()], 
  validate, 
  async (req: Request, res: Response) => {
    try {
      const application = await Application.findByPk(req.params.id);
      if (!application) {
        return res.status(404).json({ error: 'Application not found' });
      }
      await application.destroy();
      res.status(200).json({ message: 'Application deleted successfully' });
    } catch (error) {
      logger.error(error.message);
      res.status(500).json({ error: 'Failed to delete application' });
    }
  }
);

export default router;
