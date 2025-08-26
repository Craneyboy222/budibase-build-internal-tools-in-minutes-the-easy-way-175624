import { Pool } from 'pg';

export class BaseRepository {
    protected pool: Pool;
    protected table: string;

    constructor(pool: Pool, table: string) {
        this.pool = pool;
        this.table = table;
    }

    async findAll() {
        try {
            const result = await this.pool.query(`SELECT * FROM ${this.table}`);
            return result.rows;
        } catch (error) {
            console.error(`Error fetching all records from ${this.table}:`, error);
            throw error;
        }
    }

    async deleteById(id: number) {
        try {
            const result = await this.pool.query(`DELETE FROM ${this.table} WHERE id = $1 RETURNING *`, [id]);
            return result.rows[0];
        } catch (error) {
            console.error(`Error deleting record from ${this.table} by ID:`, error);
            throw error;
        }
    }
}