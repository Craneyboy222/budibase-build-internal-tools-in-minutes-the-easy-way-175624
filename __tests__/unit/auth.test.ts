import { authenticateUser } from '../services/auth';
describe('Authentication Service', () => {
  it('should authenticate valid user credentials', async () => {
    const result = await authenticateUser('validUser', 'validPassword');
    expect(result).toBeTruthy();
  });

  it('should reject invalid user credentials', async () => {
    const result = await authenticateUser('invalidUser', 'invalidPassword');
    expect(result).toBeFalsy();
  });
});