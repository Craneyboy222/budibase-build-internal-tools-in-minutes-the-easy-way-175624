import express, { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/productService';
import { Product } from '../models/product';

const router = express.Router();

// Get all products
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await ProductService.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
});

// Create a new product
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product: Product = req.body;
    const newProduct = await ProductService.createProduct(product);
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
});

export default router;
