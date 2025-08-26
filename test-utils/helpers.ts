import { Client } from 'pg';

let client: Client;

export async function connectToDatabase() {
  client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
}

export async function closeDatabaseConnection() {
  if (client) {
    await client.end();
  }
}

export async function resetDatabase() {
  // Implement database reset logic
}