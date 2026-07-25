import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import { redisConnection } from '../config/redis.config.js';

// Limitador exticto para endpoints que consumen IA
export const aiRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // ventana de tiempo: 15 minutos
    max: 10, // maximo 10 peticiones por ventana por usuario/IP
    standarHeaders: true, // Devuelve headers estándar 'RateLimit-*' en la respuesta HTTP
    legacyHeaders: false, // Desactiva los headers antiguos 'X-RateLimit-*'
    store: new RedisStore({
        sendCommand: (...args) => redisConnection.call(...args),
        prefix: 'rl:ai:' // prefijo de las claves en Redis para no colisionar
    }),
    message: {
        status: 429,
        error: 'Has superado el límite de consultas a la IA. Inténtalo de nuevo en 15 minutos.'
    }
});

// Limitador general para el resto de la API
export const globalRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standarHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
        sendCommand: (...args) => redisConnection.call(...args),
        prefix: 'rl:global:'
    }),
    message: {
        status: 429,
        error: 'Has superado el límite de consultas. Inténtalo de nuevo en 15 minutos.'
    }
});