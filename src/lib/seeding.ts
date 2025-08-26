import { seedDatabase } from '../utils/seeding';

const seedData = [
  { text: 'INSERT INTO roles(name, permissions) VALUES($1, $2)', params: ['Admin', ['ALL'] ] },
  { text: 'INSERT INTO users(name, email, role) VALUES($1, $2, $3)', params: ['John Doe', 'john@example.com', 'Admin'] }
  // Add more seed data as needed
];

export async function runSeeding() {
  console.log('Starting database seeding...');
  try {
    await seedDatabase(seedData);
    console.log('Database seeding completed.');
  } catch (error) {
    console.error('Seeding process failed:', error);
  }
}
