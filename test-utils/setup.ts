import { beforeAll, afterAll } from '@jest/globals';
import { connectToDatabase, closeDatabaseConnection } from './helpers';

beforeAll(async () => {
  await connectToDatabase();
});

afterAll(async () => {
  await closeDatabaseConnection();
});