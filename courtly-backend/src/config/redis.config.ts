import { Redis } from "ioredis";
import logger from './logger.config.js';


export const redis = new Redis(
    process.env.REDIS_URL || "redis://localhost:6379",
    { maxRetriesPerRequest: null }
);

redis.on("connect", () => {
    logger.info("Connected to Redis server");
});

redis.on("error", (error) => {
    logger.error(`Redis error: ${error.message}`);
});