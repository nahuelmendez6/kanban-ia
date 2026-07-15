import * as taskRepository from '../../repositories/task.repository.js';

export const createTask = async (data) => {
    const newTask = await taskRepository.createTask(data);
    return newTask;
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

export const findByUserId = async (userId) => {
    const tasks = await taskRepository.findByUserId(userId);
    return tasks;
}

export const findByIdAndUserId = async (userId, id) => {
    const task = await taskRepository.findByIdAndUserId(userId, id);
    return task;
}