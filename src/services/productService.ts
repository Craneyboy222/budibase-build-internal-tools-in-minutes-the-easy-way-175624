import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { Application, Component, Integration, Template, Workflow } from '../models';
import { authenticate, authorize } from '../middleware/auth';
import { logger } from '../utils/logger';

export class ProductService {
  // Middleware to validate application data
  static validateApplication() {
    return [
      body('name').isString().withMessage('Application name must be a string'),
      body('components').isArray().withMessage('Components must be an array'),
      body('workflows').isArray().withMessage('Workflows must be an array'),
      body('integrations').isArray().withMessage('Integrations must be an array')
    ];
  }

  // Create a new application
  static async createApplication(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, components, workflows, integrations } = req.body;
      const application = await Application.create({ name, components, workflows, integrations });
      res.status(201).json(application);
    } catch (error) {
      logger.error('Error creating application:', error);
      next(error);
    }
  }

  // Fetch an application by ID
  static async getApplication(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const application = await Application.findByPk(id, {
        include: [Component, Workflow, Integration]
      });
      if (!application) {
        return res.status(404).json({ message: 'Application not found' });
      }
      res.json(application);
    } catch (error) {
      logger.error('Error fetching application:', error);
      next(error);
    }
  }

  // Update an application
  static async updateApplication(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { name, components, workflows, integrations } = req.body;

      const application = await Application.findByPk(id);
      if (!application) {
        return res.status(404).json({ message: 'Application not found' });
      }

      application.name = name || application.name;
      application.components = components || application.components;
      application.workflows = workflows || application.workflows;
      application.integrations = integrations || application.integrations;
      await application.save();

      res.json(application);
    } catch (error) {
      logger.error('Error updating application:', error);
      next(error);
    }
  }

  // Delete an application
  static async deleteApplication(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;

      const application = await Application.findByPk(id);
      if (!application) {
        return res.status(404).json({ message: 'Application not found' });
      }

      await application.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting application:', error);
      next(error);
    }
  }
}

// Express routes
import express from 'express';

const router = express.Router();

router.post('/applications', 
  authenticate,
  authorize('admin'),
  ProductService.validateApplication(),
  ProductService.createApplication);

router.get('/applications/:id', 
  authenticate,
  ProductService.getApplication);

router.put('/applications/:id', 
  authenticate,
  authorize('admin'),
  ProductService.validateApplication(),
  ProductService.updateApplication);

router.delete('/applications/:id', 
  authenticate,
  authorize('admin'),
  ProductService.deleteApplication);

export default router;
