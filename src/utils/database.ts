import { Pool } from 'pg';
import { logError } from './logging';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export async function query(text: string, params?: any[]) {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res;
  } catch (err) {
    logError('Database Query Error', err);
    throw err;
  } finally {
    client.release();
  }
}

export async function transaction(queries: { text: string; params?: any[] }[]) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const query of queries) {
      await client.query(query.text, query.params);
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    logError('Transaction Error', err);
    throw err;
  } finally {
    client.release();
  }
}
