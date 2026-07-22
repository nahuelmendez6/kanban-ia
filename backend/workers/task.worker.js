import { Worker } from 'bullmq';
import { redisConnection } from '../config/redis.js';
import { enrichTaskWithAI} from '../services/ai/ai.service.js';
import * as taskRepository from '../repositories/task.repository.js';
import { sendNotificationToUser } from '../services/sse.service.js';

export const taskWorker = new Worker('task-enrichment', async (job) => {
    const { taskId, title, userId } = job.data;

    console.log(`[Worker] Procesando enriquecimiento de IA para tarea: ${taskId}`);

    // 1. Llamamos a IA
    const aiData = await enrichTaskWithAI(title);

    // 2. Actualizamos en base de datos con tags y subtareas
    const updatedTask = await taskRepository.updateTask(userId, taskId, {
        priority: aiData.priority,
        tags: aiData.tags,
        subTasks: aiData.subTasks,
        aiGenerated: true
    });

    // 3. Notificamos al frontend en tiempo real
    sendNotificationToUser(userId, {
        type: 'TASK_ENRICHED',
        payload: updatedTask,
    });

    
}, { connection: redisConnection });