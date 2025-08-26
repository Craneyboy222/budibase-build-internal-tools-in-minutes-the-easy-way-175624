import Redis from 'ioredis';

const redis = new Redis();

export const setCache = async (key: string, value: any, expiry: number = 3600) => {
  await redis.set(key, JSON.stringify(value), 'EX', expiry);
};

export const getCache = async (key: string) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export const clearCache = async (key: string) => {
  await redis.del(key);
};

export default redis;