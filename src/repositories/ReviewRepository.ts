import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository {
    constructor(pool: Pool) {
        super(pool, 'reviews');
    }

    async findById(reviewId: number) {
        try {
            const result = await this.pool.query('SELECT * FROM reviews WHERE id = $1', [reviewId]);
            return result.rows[0];
        } catch (error) {
            console.error('Error fetching review by ID:', error);
            throw error;
        }
    }

    async createReview(review: any) {
        try {
            const result = await this.pool.query(
                'INSERT INTO reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
                [review.product_id, review.user_id, review.rating, review.comment]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating review:', error);
            throw error;
        }
    }
}