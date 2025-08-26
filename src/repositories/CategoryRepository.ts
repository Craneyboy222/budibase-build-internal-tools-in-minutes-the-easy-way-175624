import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository {
    constructor(pool: Pool) {
        super(pool, 'categories');
    }

    async findById(categoryId: number) {
        try {
            const result = await this.pool.query('SELECT * FROM categories WHERE id = $1', [categoryId]);
            return result.rows[0];
        } catch (error) {
            console.error('Error fetching category by ID:', error);
            throw error;
        }
    }

    async createCategory(category: any) {
        try {
            const result = await this.pool.query(
                'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *',
                [category.name, category.description]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating category:', error);
            throw error;
        }
    }
}