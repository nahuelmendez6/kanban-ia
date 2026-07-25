import * as taskService from '../services/task/task.service.js';

export const createTask = async (req, res, next) => {

    const userId = req.user.id_user;
    
    try {
        // extraccion de body de request
        const data = req.body;

        // creacion de nuevo objeto tast
        const newTask = await taskService.createTask(userId, data);

        return res.status(201).json(newTask);
    } catch (error) {
        next(error);
    }
}

export const updateTask = async (req, res, next) => {
    try {
        // extraemos userId que viene inyectado por el middleware validateToken
        const userId = req.user.id_user;
        
        // extraemos el Id de la tarea desde los parametros de la URL (/api/tasks(:id)
        const { id } = req.params;

        // extraemos los datos a actualizar que vienen en body
        const data = req.body;

        // llamamos a servicio de actualizacion
        const updatedTask = await taskService.updateTask(userId, id, data);

        // respondemos al cliente con la tarea actualizada y estado 200
        return res.status(200).json(updatedTask);
    } catch (error) {
        // Si el servicio lanza error lo pasamos al middleware centralizado de errores con next()
        next(error);
    }
}

export const deleteTask = async (req, res, next) => {
    try {
        // extraccion de userID
        const userId = req.user.id_user;

        // extracción de id de tarea
        const { id } = req.params;

        // llamada al servicio
        const deletedTask = await taskService.deleteTask(userId, id);

        return res.status(200).json(deletedTask);
    } catch (error) {
        next(error);
    }
}

export const findByUserId = async (req, res, next) => {
    try {
        // extraccion de userID
        const userId = req.user.id_user;

        // llamada al servicio
        const tasks = await taskService.findByUserId(userId);

        return res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
}

export const findByIdAndUserId = async (req, res, next) => {
    try {
        // extraccion de userId
        const userId = req.user.id_user;
    
        // extraccion de id_task
        const { id } = req.params;

        // llamada al servicio
        const task = await taskService.findByIdAndUserId(userId, id);

        return res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

export const getStandup = async (req, res, next) => {
    try {
        const userId = req.user.id_user;
        const forcedRefresh = req.query.refresh === 'true'; // permite ?refresh=true

        const standup = await taskService.getDailyStandup(userId, forcedRefresh);

        return res.status(200).json(standup);
    } catch (error) {
        next(error);
    }
}