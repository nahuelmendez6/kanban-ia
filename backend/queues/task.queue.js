/**
 * crea la cola que recibe las tareas en el servicio
 * Esta instancia se encarga de empaquetar los trabajos (jobs)
 * y meterlos en Redis
 */

import { Queue } from 'bullmq';
import { redisConnection } from '../config/redis.js';

// Definición de la cola
/**
 * BullMQ usa el nombre task-enrichment para agrupar las claves
 * dentro de Redis
 */
export const taskQueue = new Queue('task-enrichment', {
    connection: redisConnection
});


// Funcion para añadir trabajos
/**
 * 
 * @param {*} taskId 
 * @param {*} title 
 * @param {*} userId 
 * Esta funcion se llama desde el controlador/servicio cuando
 * se necesita disparar el proceso en segundo plano
 */
export const addEnrichmentJob = async (taskId, title, userId) => {
    await taskQueue.add('enrich-task', {taskId, title, userId},{
        attempts: 3, // si la IA falla por timeout, reintenta automaticamente 3 veces
        backoff: {
            type: 'exponential', // espera 1s, luego 2s, luego 4s entre reintentos
            delay: 1000
        },
        removeOnComplete: true // limpia el trabajo de redis al terminar
    })
}