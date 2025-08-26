import { getUserById } from '../services/user';
describe('User Service', () => {
  it('should return user data when given a valid ID', async () => {
    const user = await getUserById(1);
    expect(user).toEqual({ id: 1, name: 'John Doe', role: 'admin' });
  });

  it('should return null for an invalid user ID', async () => {
    const user = await getUserById(999);
    expect(user).toBeNull();
  });
});