import { Router } from 'express';
import { validateToken } from '../middlewares/auth.middleware.js';
import { handleSSE } from '../controllers/sse.controller.js';

const router = Router();

// Endpoint al que se conectará el frontend
router.get('/events', validateToken, handleSSE);

export default router;