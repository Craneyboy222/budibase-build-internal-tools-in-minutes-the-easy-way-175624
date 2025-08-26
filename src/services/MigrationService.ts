import { Client } from 'pg';
import { applyMigrations } from '../lib/migrations';

class MigrationService {
  private client: Client;

  constructor() {
    this.client = new Client({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });
  }

  async migrate() {
    try {
      await this.client.connect();
      console.log('Connected to the database for migration');
      await applyMigrations(this.client);
      console.log('Database migration completed');
    } catch (err) {
      console.error('Migration error', err);
      throw new Error('Database migration failed');
    } finally {
      await this.client.end();
    }
  }
}

export default new MigrationService();