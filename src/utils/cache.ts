import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 100, checkperiod: 120 });

export function setCache(key: string, value: any, ttl?: number) {
  cache.set(key, value, ttl);
}

export function getCache(key: string): any {
  return cache.get(key);
}

export function deleteCache(key: string): void {
  cache.del(key);
}

export function flushCache(): void {
  cache.flushAll();
}

export function cacheMiddleware(req, res, next) {
  const key = req.originalUrl || req.url;
  const cachedResponse = getCache(key);
  if (cachedResponse) {
    return res.json(cachedResponse);
  } else {
    res.sendResponse = res.json;
    res.json = (body) => {
      setCache(key, body);
      res.sendResponse(body);
    };
    next();
  }
}
