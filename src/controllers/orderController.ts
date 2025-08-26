import express, { Request, Response, NextFunction } from 'express';
import { OrderService } from '../services/orderService';
import { Order } from '../models/order';

const router = express.Router();

// Get all orders
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await OrderService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
});

// Create a new order
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order: Order = req.body;
    const newOrder = await OrderService.createOrder(order);
    res.status(201).json(newOrder);
  } catch (error) {
    next(error);
  }
});

export default router;
