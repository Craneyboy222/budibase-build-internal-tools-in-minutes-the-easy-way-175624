import DatabaseService from './DatabaseService';

class SeedingService {
  async seed() {
    try {
      // Example: Seed roles
      const roles = [
        { name: 'Admin' },
        { name: 'User' },
        { name: 'Guest' }
      ];

      for (const role of roles) {
        await DatabaseService.insert('Roles', role);
      }

      console.log('Database seeding completed');
    } catch (err) {
      console.error('Seeding error', err);
      throw new Error('Database seeding failed');
    }
  }
}

export default new SeedingService();