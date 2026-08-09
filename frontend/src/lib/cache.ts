import Redis from "ioredis";

export function getRedisClient() {
  const url = process.env.REDIS_URL;
  if (!url) return null;
  return new Redis(url, { maxRetriesPerRequest: 1, lazyConnect: true });
}
