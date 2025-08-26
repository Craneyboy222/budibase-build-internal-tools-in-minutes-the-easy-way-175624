import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository {
    constructor(pool: Pool) {
        super(pool, 'notifications');
    }

    async findById(notificationId: number) {
        try {
            const result = await this.pool.query('SELECT * FROM notifications WHERE id = $1', [notificationId]);
            return result.rows[0];
        } catch (error) {
            console.error('Error fetching notification by ID:', error);
            throw error;
        }
    }

    async createNotification(notification: any) {
        try {
            const result = await this.pool.query(
                'INSERT INTO notifications (user_id, message, read) VALUES ($1, $2, $3) RETURNING *',
                [notification.user_id, notification.message, notification.read]
            );
            return result.rows[0];
        } catch (error) {
            console.error('Error creating notification:', error);
            throw error;
        }
    }
}