import { Router } from 'express';
import * as taskController from '../controllers/task.controller.js';
import * as authMiddleware from '../middleware/auth.middleware.js';

const router = Router();

router.post('/create',
    authMiddleware.validateToken,
    taskController.createTask
);

router.put('/update/:id',
    authMiddleware.validateToken,
    taskController.updateTask
);

router.patch('/delete/:id',
    authMiddleware.validateToken,
    taskController.deleteTask
);

router.get('/',
    authMiddleware.validateToken,
    taskController.findByUserId
);

router.get('/:id',
    authMiddleware.validateToken,
    taskController.findByIdAndUserId
);


export default router;