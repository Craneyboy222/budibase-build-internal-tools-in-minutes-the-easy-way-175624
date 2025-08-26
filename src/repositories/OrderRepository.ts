import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository {
    constructor(pool: Pool) {
        super(pool, 'orders');
    }

    async findById(orderId: number) {
        try {
            const result = await this.pool.query('SELECT * FROM orders WHERE id = $1', [orderId]);
            return result.rows[0];
        } catch (error) {
            console.error('Error fetching order by ID:', error);
            throw error;
        }
    }

    async createOrder(order: any) {
        try {
            const result = await this.pool.query(
                'INSERT INTO orders (user_id, product_id, quantity, total_price) VALUES ($1, $2, $3, $4) RETURNING *',
                [order.user_id, order.product_id, order.quantity, order.total_price]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    }
}