import { prisma } from '../config/prisma.js';

export const createSubTask = async (data) => {

    // payload
    const createPayload = data;

    // Guardamos en db
    const newSubTask = await prisma.subTask.create({
        data: createPayload
    });
}

export const updateSubTask = async (id, data) => {

    const updatePayload = data;

    const updatedSubTask = await prisma.subTask.update({
        where: {
            id: id
        },
        data: updatePayload   
    });
}

export const findByTaskId = async (taskId) => {
    return await prisma.task.findAll({
        where: {
            id: taskId,
            isDeleted: false
        }
    });
}

export const findSubTaskByIdAndUSerId = async (subTaskId, userId) => {
    return await prisma.subTask.findFirst({
        where: {
            id: subTaskId,
            task: {
                userId: userId // Navega la relacion Task -> userId
            }
        }
    })
}