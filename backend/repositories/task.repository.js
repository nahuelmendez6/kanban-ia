import { prisma } from '../config/prisma.js';

// creacion de task
export const createTask = async (data) => {
    return await prisma.task.create({
        data: data,
    });
}

// edicion de task
export const updateTask = async (userId, id, data) => {
    return await prisma.task.update({
        where: {
            id: id
        },
        data: data
    })
}

// buscar task por id
export const findByIdAndUserId = async (id, userId) => {
    return await prisma.task.findFirst({
        where: {
            id: id,
            userId: userId
        }
    });
}

// buscar todas por id de usuario
export const findByUserId = async (userId) => {
    return await prisma.task.findMany({
        where: {
            userId: userId
        }
    });
}