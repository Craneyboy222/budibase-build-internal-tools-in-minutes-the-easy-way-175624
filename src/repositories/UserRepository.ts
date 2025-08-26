import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository {
    constructor(pool: Pool) {
        super(pool, 'users');
    }

    async findById(userId: number) {
        try {
            const result = await this.pool.query('SELECT * FROM users WHERE id = $1', [userId]);
            return result.rows[0];
        } catch (error) {
            console.error('Error fetching user by ID:', error);
            throw error;
        }
    }

    async createUser(user: any) {
        try {
            const result = await this.pool.query(
                'INSERT INTO users (name, email, role_id) VALUES ($1, $2, $3) RETURNING *',
                [user.name, user.email, user.role_id]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    }
}