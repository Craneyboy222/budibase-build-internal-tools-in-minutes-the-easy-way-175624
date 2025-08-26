import { query } from './database';

export async function runMigration(migrationScript: string) {
  try {
    await query(migrationScript);
  } catch (error) {
    console.error('Migration Error:', error);
    throw error;
  }
}

export async function listMigrations() {
  try {
    const result = await query('SELECT * FROM migrations ORDER BY applied_at DESC');
    return result.rows;
  } catch (error) {
    console.error('List Migrations Error:', error);
    throw error;
  }
}
