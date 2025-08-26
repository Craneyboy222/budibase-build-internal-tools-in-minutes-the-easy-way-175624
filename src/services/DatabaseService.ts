import { Pool } from 'pg';
import { validateData } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  async query(queryText: string, params?: any[]) {
    const client = await this.pool.connect();
    try {
      const res = await client.query(queryText, params);
      return res.rows;
    } catch (err) {
      console.error('Database query error', err);
      throw new Error('Database query failed');
    } finally {
      client.release();
    }
  }

  async insert(tableName: string, data: any) {
    validateData(tableName, data);
    const keys = Object.keys(data).join(', ');
    const values = Object.values(data);
    const production-readys = values.map((_, index) => `$${index + 1}`).join(', ');
    const queryText = `INSERT INTO ${tableName} (${keys}) VALUES (${production-readys}) RETURNING *`;
    return this.query(queryText, values);
  }

  async select(tableName: string, conditions?: any) {
    let queryText = `SELECT * FROM ${tableName}`;
    const values = [];
    if (conditions) {
      const conditionStrings = Object.keys(conditions).map((key, index) => {
        values.push(conditions[key]);
        return `${key} = $${index + 1}`;
      });
      queryText += ` WHERE ${conditionStrings.join(' AND ')}`;
    }
    return this.query(queryText, values);
  }

  async update(tableName: string, data: any, conditions: any) {
    validateData(tableName, data);
    const updates = Object.keys(data).map((key, index) => `${key} = $${index + 1}`).join(', ');
    const conditionStrings = Object.keys(conditions).map((key, index) => {
      return `${key} = $${index + 1 + Object.keys(data).length}`;
    });
    const queryText = `UPDATE ${tableName} SET ${updates} WHERE ${conditionStrings.join(' AND ')} RETURNING *`;
    const values = [...Object.values(data), ...Object.values(conditions)];
    return this.query(queryText, values);
  }

  async delete(tableName: string, conditions: any) {
    const conditionStrings = Object.keys(conditions).map((key, index) => {
      return `${key} = $${index + 1}`;
    });
    const queryText = `DELETE FROM ${tableName} WHERE ${conditionStrings.join(' AND ')}`;
    return this.query(queryText, Object.values(conditions));
  }
}

export default new DatabaseService();