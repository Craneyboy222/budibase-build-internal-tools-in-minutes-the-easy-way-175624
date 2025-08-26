import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { verifyToken, checkRole } from '../middleware/authMiddleware';
import { createOrder, getOrderById, updateOrder, deleteOrder, listOrders } from '../controllers/orderController';
import { Order } from '../models/Order';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/orders - List all orders
router.get('/', verifyToken, checkRole(['admin', 'manager']), async (req: Request, res: Response) => {
  try {
    const orders = await listOrders();
    res.json(orders);
  } catch (error) {
    logger.error('Error listing orders', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/orders/:id - Get a specific order by ID
router.get('/:id', verifyToken, checkRole(['admin', 'manager']), async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const order = await getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logger.error('Error fetching order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/orders - Create a new order
router.post('/', [
  verifyToken,
  checkRole(['admin', 'manager']),
  check('customerId').isUUID(),
  check('items').isArray({ min: 1 }),
  handleErrors
], async (req: Request, res: Response) => {
  try {
    const orderData: Order = req.body;
    const newOrder = await createOrder(orderData);
    res.status(201).json(newOrder);
  } catch (error) {
    logger.error('Error creating order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT /api/orders/:id - Update an existing order
router.put('/:id', [
  verifyToken,
  checkRole(['admin', 'manager']),
  check('items').optional().isArray({ min: 1 }),
  handleErrors
], async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const orderData: Partial<Order> = req.body;
    const updatedOrder = await updateOrder(orderId, orderData);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    logger.error('Error updating order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /api/orders/:id - Delete an order
router.delete('/:id', verifyToken, checkRole(['admin']), async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id;
    const result = await deleteOrder(orderId);
    if (!result) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting order', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
