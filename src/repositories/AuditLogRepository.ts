import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository {
    constructor(pool: Pool) {
        super(pool, 'audit_logs');
    }

    async logAction(action: any) {
        try {
            const result = await this.pool.query(
                'INSERT INTO audit_logs (user_id, action, timestamp) VALUES ($1, $2, $3) RETURNING *',
                [action.user_id, action.action, action.timestamp]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error logging action:', error);
            throw error;
        }
    }
}