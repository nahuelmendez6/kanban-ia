import { Router } from 'express';
import * as subTaskController from '../controllers/sub.task.controller.js';
import * as authMiddleware from '../middleware/auth.middleware.js';

const router = Router();

router.post('/create',
    authMiddleware.validateToken,
    subTaskController.createSubTask
);

router.put('/update/:id',
    authMiddleware.validateToken,
    subTaskController.updateSubTask
);

router.patch('/delete/:id',
    authMiddleware.validateToken,
    subTaskController.deleteSubTask
);

router.get('/:taskId',
    authMiddleware.validateToken,
    subTaskController.findByTaskId
);

router.get('/:id',
    authMiddleware.validateToken,
    subTaskController.findSubTaskByIdAndUSerId
);

export default router;