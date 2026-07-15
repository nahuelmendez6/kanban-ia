import * as subTaskService from '../services/task/sub.task.service.js';

export const createSubTask = async (req, res, next) => {
    try {
        // extraccion de data de req
        const data = req.body;

        // creacion de nueva subtask
        const newSubTask = await subTaskService.createSubTask(data);

        return res.status(201).json(newSubTask);
    } catch (error) {
        next(error);
    }
}

export const updateSubTask = async (req, res, next) => {
    try {
        // extraccion de userId inyectado por el middleware
        const userId = req.user.id_user;

        // extraccion de id de subtask
        const { id } = req.params;

        // extraccion de datos a actualizar
        const data = req.body;

        // llamamos al servicio
        const updatedSubTask = await subTaskService.updateSubTask(userId, id, data);

        return res.status(200).json(updatedSubTask);
    } catch (error) {
        next(error);
    }
}

export const deleteSubTask = async (req, res, next) => {
    try {
        const userId = req.user.id_user;
        const { id } = req.params;

        // llamada al servicio
        const deletedSubTask = subTaskService.deleteSubTask(userId, id);

        return res.status(200).json(deletedSubTask);
    } catch (error) {
        next(error);
    }
}

export const findByTaskId = async (req, res, next) => {
    try {
        const { taskId } = req.params;

        // llamada al servicio
        const subTasks = await subTaskService.findByTaskId(taskId);

        return res.status(200).json(subTasks);
    } catch (error) {
        next(error);
    }
}

export const findSubTaskByIdAndUSerId = async (req, res, next) => {
    try {
        const userId = req.user.id_user;
        const { id } = req.params;

        // llamada al servicio
        const subTask = await subTaskService.findSubTaskByIdAndUSerId(id, userId);

        return res.status(200).json(subTask);
    } catch (error) {
        next(error);
    }
}