import request from 'supertest';
import app from '../../app';
describe('Auth Integration Tests', () => {
  it('should login with correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'validUser', password: 'validPassword' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should not login with incorrect credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'invalidUser', password: 'invalidPassword' });
    expect(res.statusCode).toEqual(401);
  });
});