import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import * as authMiddleware from '../middleware/auth.middleware.js';


const router = Router();

router.post('/register', 
    authMiddleware.validateRegister,
    authController.registerUser);

router.post('/login', 
    authMiddleware.validateLogin,
    authController.login);

export default router;