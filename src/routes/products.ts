import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/authMiddleware';
import { hasRole } from '../middleware/roleMiddleware';
import { ProductController } from '../controllers/ProductController';
import { logger } from '../utils/logger';

const router = express.Router();
const productController = new ProductController();

// Error handling middleware
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    logger.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
};

// Validate request
const validate = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// Route to get all products
router.get('/', verifyToken, hasRole(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await productController.getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
});

// Route to create a new product
router.post('/', [
    verifyToken, 
    hasRole(['admin']),
    body('name').isString().notEmpty(),
    body('description').isString().optional(),
    body('price').isFloat({ gt: 0 }),
    validate
], async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await productController.createProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
});

// Route to get a product by ID
router.get('/:productId', [
    verifyToken, 
    hasRole(['admin', 'manager']),
    param('productId').isUUID(),
    validate
], async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await productController.getProductById(req.params.productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
});

// Route to update a product
router.put('/:productId', [
    verifyToken, 
    hasRole(['admin']),
    param('productId').isUUID(),
    body('name').isString().optional(),
    body('description').isString().optional(),
    body('price').isFloat({ gt: 0 }).optional(),
    validate
], async (req: Request, res: Response, next: NextFunction) => {
    try {
        const updatedProduct = await productController.updateProduct(req.params.productId, req.body);
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        next(error);
    }
});

// Route to delete a product
router.delete('/:productId', [
    verifyToken, 
    hasRole(['admin']),
    param('productId').isUUID(),
    validate
], async (req: Request, res: Response, next: NextFunction) => {
    try {
        const deleted = await productController.deleteProduct(req.params.productId);
        if (!deleted) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

router.use(errorHandler);

export default router;
