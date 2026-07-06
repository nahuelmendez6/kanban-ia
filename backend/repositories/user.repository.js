/**
 * El repositorio se encarga unica y exclusivamente de acceder
 * a la base de datos.
 */

// Importacion de la instancia singletone de prisma
import { prisma } from '../config/prisma.js';

export const findById = async (id) => {
    return await prisma.user.findUnique({
        where: {
            id: id
        },
    });
}

export const findByEmail = async (email) => {
    return await prisma.user.findUnique({
        where: {
            email: email
        },
    });
}

export const create = async (data) => {
    return await prisma.user.create({
        data: data,
    });
}

export const update = async (id, data) => {
    return await prisma.user.update({
        where: {
            id: id,
        },
        data: data
    });
}