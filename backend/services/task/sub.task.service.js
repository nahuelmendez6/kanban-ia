import * as subTaskRepository from '../../repositories/sub.task.repository.js';

export const createSubTask = async (data) => {
    const newSubTask = await subTaskRepository.createSubTask(data);
    return newSubTask;
}

export const updateSubTask = async (userId, subTaskId, data) => {
    // verifico que la sub task pertenezca al usuario
    const userSubTask = await subTaskRepository.findSubTaskByIdAndUSerId(subTaskId, userId);
    if (!userSubTask) {
        throw new Error("Subtask not found or unauthorized"); 
    }

    // limpieza de datos antes de edicion
    const { title, isCompleted } = data;

    // construccion del payload de edicion
    const udpatePayload = {
        title,
        isCompleted
    }

    // llamada al servicio de edicion
    const updatedSubTask = await subTaskRepository.updateSubTask(subTaskId, udpatePayload);
    return updatedSubTask;
}

export const deleteSubTask = async (userId, subTaskId) => {
    // verifico que la sub task pertenezca al usuario
    const userSubTask = await subTaskRepository.findSubTaskByIdAndUSerId(subTaskId, userId);
    if (!userSubTask) {
        throw new Error("Subtask not found or unauthorized"); 
    }

    // payload de eliminacion
    const deltePayload = {
        isDeleted: true,
    }

    // llamada al metedo de eliminacion
    const deletedSubTask = await subTaskRepository.updateSubTask(subTaskId, deltePayload);
    return deletedSubTask;

}

export const findByTaskId = async (taskId) => {
    const subTasks = await subTaskRepository.findByTaskId(taskId);
    return subTasks;
}

export const findSubTaskByIdAndUSerId = async (subTaskId, userId) => {
    const subTasks = await subTaskRepository.findSubTaskByIdAndUSerId(subTaskId, userId);
    return subTasks;
}