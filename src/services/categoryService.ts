import { Request, Response, NextFunction } from 'express';
import { Category } from '../models/Category';
import { logger } from '../utils/logger';

class CategoryService {
  async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      const category = await Category.create({ name });
      res.status(201).json(category);
    } catch (error) {
      logger.error('Error creating category:', error);
      next(error);
    }
  }

  async getCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await Category.findByPk(req.params.id);
      if (!category) throw new Error('Category not found');
      res.status(200).json(category);
    } catch (error) {
      logger.error('Error fetching category:', error);
      next(error);
    }
  }
}

export const categoryService = new CategoryService();
