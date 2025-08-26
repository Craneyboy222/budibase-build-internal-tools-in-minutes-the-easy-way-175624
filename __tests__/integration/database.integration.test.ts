import request from 'supertest';
import app from '../../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/users should return all users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/applications should create an application', async () => {
    const response = await request(app).post('/api/applications').send({ name: 'Integration Test App', ownerId: 1 });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('GET /api/applications/:id should return application details', async () => {
    const response = await request(app).get('/api/applications/1');
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });
});