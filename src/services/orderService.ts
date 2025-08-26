import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { Order, validateOrder } from '../models/order';
import { authenticate, authorize } from '../middleware/auth';
import { logger } from '../utils/logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10)
});

export class OrderService {
  public static async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);
      authorize(req, 'create:order');

      const { error } = validateOrder(req.body);
      if (error) return res.status(400).json({ error: error.details[0].message });

      const order: Order = req.body;

      const query = 'INSERT INTO orders (user_id, product_id, quantity, status) VALUES ($1, $2, $3, $4) RETURNING *';
      const values = [order.userId, order.productId, order.quantity, order.status];

      const result = await pool.query(query, values);

      logger.info('Order created successfully', { orderId: result.rows[0].id });

      res.status(201).json(result.rows[0]);
    } catch (error) {
      logger.error('Error creating order', { error });
      next(error);
    }
  }

  public static async getOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);
      authorize(req, 'read:order');

      const orderId = parseInt(req.params.id, 10);

      const query = 'SELECT * FROM orders WHERE id = $1';
      const result = await pool.query(query, [orderId]);

      if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });

      logger.info('Order retrieved successfully', { orderId });

      res.json(result.rows[0]);
    } catch (error) {
      logger.error('Error retrieving order', { error });
      next(error);
    }
  }

  public static async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);
      authorize(req, 'update:order');

      const { error } = validateOrder(req.body);
      if (error) return res.status(400).json({ error: error.details[0].message });

      const orderId = parseInt(req.params.id, 10);
      const order: Order = req.body;

      const query = 'UPDATE orders SET user_id = $1, product_id = $2, quantity = $3, status = $4 WHERE id = $5 RETURNING *';
      const values = [order.userId, order.productId, order.quantity, order.status, orderId];

      const result = await pool.query(query, values);

      if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });

      logger.info('Order updated successfully', { orderId });

      res.json(result.rows[0]);
    } catch (error) {
      logger.error('Error updating order', { error });
      next(error);
    }
  }

  public static async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);
      authorize(req, 'delete:order');

      const orderId = parseInt(req.params.id, 10);

      const query = 'DELETE FROM orders WHERE id = $1 RETURNING *';
      const result = await pool.query(query, [orderId]);

      if (result.rows.length === 0) return res.status(404).json({ error: 'Order not found' });

      logger.info('Order deleted successfully', { orderId });

      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting order', { error });
      next(error);
    }
  }
}
