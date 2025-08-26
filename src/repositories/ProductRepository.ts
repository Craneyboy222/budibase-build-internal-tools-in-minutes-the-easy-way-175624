import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository {
    constructor(pool: Pool) {
        super(pool, 'products');
    }

    async findById(productId: number) {
        try {
            const result = await this.pool.query('SELECT * FROM products WHERE id = $1', [productId]);
            return result.rows[0];
        } catch (error) {
            console.error('Error fetching product by ID:', error);
            throw error;
        }
    }

    async createProduct(product: any) {
        try {
            const result = await this.pool.query(
                'INSERT INTO products (name, description, price, category_id) VALUES ($1, $2, $3, $4) RETURNING *',
                [product.name, product.description, product.price, product.category_id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating product:', error);
            throw error;
        }
    }
}