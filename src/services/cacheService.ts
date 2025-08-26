import Redis from 'ioredis';

export class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  async get(key: string) {
    try {
      return await this.redisClient.get(key);
    } catch (error) {
      console.error('Error getting cache:', error);
      throw error;
    }
  }

  async set(key: string, value: string) {
    try {
      await this.redisClient.set(key, value);
    } catch (error) {
      console.error('Error setting cache:', error);
      throw error;
    }
  }
}
