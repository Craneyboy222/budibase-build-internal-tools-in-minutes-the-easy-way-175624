import express, { Request, Response, NextFunction } from 'express';
import { CategoryService } from '../services/categoryService';
import { Category } from '../models/category';

const router = express.Router();

// Get all categories
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await CategoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
});

// Create a new category
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category: Category = req.body;
    const newCategory = await CategoryService.createCategory(category);
    res.status(201).json(newCategory);
  } catch (error) {
    next(error);
  }
});

export default router;
