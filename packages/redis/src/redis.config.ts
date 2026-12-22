import { env } from "@repo/env-config";
import { Redis } from "ioredis";

const globalRedis = global as unknown as { redis: Redis };

export const redisClient =
  globalRedis.redis ||
  new Redis({
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
    password: env.REDIS_PASSWORD,
  });

if (env.NODE_ENV !== "production") globalRedis.redis = redisClient;
