/**
 * Creamos y exportamos una conexión reutilizable a Redis
 */
import Redis from 'ioredis';

export const redisConnection = new Redis(process.env.REDIS_URL || 'redis://127.0.0.1:63790', {
    maxRetriePerRequest: null,
});