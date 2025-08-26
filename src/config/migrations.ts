import { migrate } from 'node-pg-migrate';
import { DATABASE_URL } from './env';

const runMigrations = async () => {
  await migrate({
    databaseUrl: DATABASE_URL,
    dir: 'migrations',
    direction: 'up',
    migrationsTable: 'pgmigrations',
  });
};

runMigrations().catch(error => {
  console.error('Migration failed:', error);
  process.exit(1);
});