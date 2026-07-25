import * as taskRepository from '../../repositories/task.repository.js';

import { enrichWithAI } from '../ai/ai.service.js';
import { addEnrichmentJob } from '../queues/task.queue.js';
import { redisConnection } from '../../config/redis.js';
import * as aiService from '../ai/ai.service.js';

// export const createTask = async (userId, data) => {

//     const { title, description, dueDate } = data;

//     // 1. PASO 1: Creacion base garantizada en DB
//     // Guardamos la tarea con datos mínimos
//     // la tarea queda registrada de forma segura
//     const initialTask = await taskRepository.createTask(
//         userId,
//         {
//         title,
//         description,
//         dueDate,
//         aiGenerated: false
//     });

//     // 2. PASO 2: Enriquecimiento con IA (Bloque defensivo aislado)
//     let aiData;

//     try {
//         // Intentamos obtener el análisis de Gemini
//         aiData = await enrichWithAI(title);
//         aiData.aiGenerated = true;  // Flag indicando que la IA funciono
//     } catch (error) {
//         // En caso de fallo, atajamos el error localmente
//         // Lo registramos en los logs de auditorio pero no lanzamos throw
//         console.error('⚠️ Fallo en la llamada a Gemini API. Aplicando fallback local:', error.message);
        
//         // Definimos el objeto fallback con valores seguros por defecto
//         aiData = {
//             priority: 'MEDIUM',
//             tags: [],
//             subtasks: [],
//             aiGenerated: false
//         }
//     }

//     // 3. PASO 3: Actualiar la tarea con los metadatos
//     // Pasamos el arreglo de etiquetas y subtareas al repositorio para ejecutar
//     // los connectOrCreate y create anidados
//     const enrichedTask = await taskRepository.updateTask(userId, initialTask.id, {
//         priority: aiData.priority,
//         tags: aiData.tags,
//         subTasks: aiData.subtasks,
//         aiGenerated: aiData.aiGenerated
//     });

//     return enrichedTask;
// }
export const createTask = async (userId, taskdata) => {
    // 1. Guardamos la tarea base en milisegundos
    const task = await taskRepository.createTask({
        ...taskdata,
        userId,
        aiGenerated: false
    });

    // 2. Despachamos el trabajo en segundo plano
    await addEnrichmentJob(task.id, tastk.title, userId);

    // 3. Respondemos de inmediato al cliente HTTP

    return task;
}

export const updateTask = async (userId,id, data) => {
    const userTask = await taskRepository.findByIdAndUserId(userId, id);
    if (!userTask) {
        throw new Error("Task not found or unauthorized"); 
    }

    // limpieza de datos antes de edicion
    const { title, description, status, priority, dueDate } = data;

    // construccion del payload que se envia para editar
    const updatePayload = {
        title,
        description,
        status,
        priority,
        dueDate,
    }

    // llamada al servicio de edicion con el nuevo payload
    const updatedTask = await taskRepository.updateTask(userId, id, updatePayload);
    return updatedTask;
}

export const deleteTask = async (userId, id) => {
    const userTask = await taskRepository.findByIdAndUserId(userId, id);
    if (!userTask) {
        throw new Error("Task not found or unauthorized");
    }

    // solo actualizamos isDeleted
    const deletePayload = {
        isDeleted: true,
    }

    const deletedTask = await taskRepository.updateTask(userId, id, deletePayload);

    return deletedTask;

}

export const getDailyStandup = async (userId, forceRefresh = false) => {
    const cacheKey = `standup:${userId}`;

    // PASO 1: Verificar si el reporte existe en cache
    if (!forceRefresh) {
        const cachedReport = await redisConnection.get(cacheKey);

        if (cachedReport) {
            console.log(`⚡ [Cache HIT] Standup devuelto desde Redis para usuario ${userId}`);
            return {
                report: cachedReport,
                cached: true
            };
        }
    }
    console.log(`[Cache MISS] Generando nuevo Standup con Gemini para usuario ${userId}...`);
    // PASO 2: Obtener tareas de la últimas 24 horas desde la DB
    const  tasks = await taskRepository.getTasksForStandup(userId);

    if (tasks.length === 0) {
        return {
            report: "No registraste actividad en las últimas 24 horas. ¡Es un buen momento para crear una nueva tarea!",
            cached: false
        };
    }

    // PASO 3: Empaquetar el listado para el prompt de la IA
    const formattedTasksText = tasks.map(t => {
        const subtasksInfo = t.subTasks && t.subTasks.length > 0
            ? ` (Subtareas: ${t.subTasks.map(st => `${st.title} [${st.completed ? 'Hecho' : 'Pendiente'}]`).join(', ')})`
            : '';
        return `- Tarea: "${t.title}" | Estado: ${t.status} | Prioridad: ${t.priority}${subtasksInfo}`;
    }).join('\n');

    // PASO 4: Generar el reporte con IA
    const reportMarkdown = await aiService.generateStandupReport(formattedTasksText);

    // PASO 5: Guardar en Redis con TTL de 1 hora (3600)
    await redisConnection.set(cacheKey, reportMarkdown, 'EX', 3600);

    return {
        report: reportMarkdown,
        cached: false
    };
}



export const findByUserId = async (userId) => {
    const tasks = await taskRepository.findByUserId(userId);
    return tasks;
}

export const findByIdAndUserId = async (userId, id) => {
    const task = await taskRepository.findByIdAndUserId(userId, id);
    return task;
}