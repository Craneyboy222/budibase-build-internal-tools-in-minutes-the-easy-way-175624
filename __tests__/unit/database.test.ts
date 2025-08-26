import { DatabaseService } from '../../src/services/database';
import { Users, Applications, Components } from '../../src/models';

describe('Database Service Unit Tests', () => {
  let dbService: DatabaseService;

  beforeEach(() => {
    dbService = new DatabaseService();
  });

  test('should retrieve user by ID', async () => {
    const user = await dbService.getUserById(1);
    expect(user).toBeDefined();
    expect(user.id).toBe(1);
  });

  test('should create a new application', async () => {
    const appData = { name: 'New App', ownerId: 1 };
    const application = await dbService.createApplication(appData);
    expect(application).toHaveProperty('id');
    expect(application.name).toBe('New App');
  });

  test('should list components of an application', async () => {
    const components = await dbService.getComponentsByApplicationId(1);
    expect(components).toBeInstanceOf(Array);
  });
});