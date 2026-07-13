import * as taskService from '../services/task/task.service.js';

export const createTask = async (req, res, next) => {
    try {
        // extraccion de body de request
        const data = req.body;

        // creacion de nuevo objeto tast
        const newTask = await taskService.createTask(data);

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