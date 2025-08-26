import pool from './database';

const seedDatabase = async () => {
  try {
    await pool.query('INSERT INTO roles (name) VALUES ($1), ($2), ($3) ON CONFLICT DO NOTHING', ['Admin', 'User', 'Guest']);
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    pool.end();
  }
};

seedDatabase();