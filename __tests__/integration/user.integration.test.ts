import request from 'supertest';
import app from '../../app';
describe('User Integration Tests', () => {
  it('should create a new user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'New User', role: 'user' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });

  it('should update an existing user', async () => {
    const res = await request(app)
      .put('/api/users/1')
      .send({ name: 'Updated User' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('name', 'Updated User');
  });
});