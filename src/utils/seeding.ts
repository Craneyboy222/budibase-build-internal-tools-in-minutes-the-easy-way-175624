import { query } from './database';

export async function seedDatabase(seedData: any[]) {
  try {
    for (const data of seedData) {
      await query(data.text, data.params);
    }
  } catch (error) {
    console.error('Seeding Error:', error);
    throw error;
  }
}
