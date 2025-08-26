import { Client } from 'pg';

export const applyMigrations = async (client: Client) => {
  const migrations = [
    `CREATE TABLE IF NOT EXISTS Roles (
      id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL UNIQUE
    );`,
    // Add other migration SQL strings here
  ];

  for (const migration of migrations) {
    try {
      await client.query(migration);
      console.log('Migration applied:', migration);
    } catch (err) {
      console.error('Error applying migration', err);
      throw err;
    }
  }
};