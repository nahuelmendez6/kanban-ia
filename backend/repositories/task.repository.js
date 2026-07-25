import { prisma } from '../config/prisma.js';

// creacion de task
export const createTask = async (userId, data) => {
    
    // Desectructuramos para separar las relaciones de los campos escalares
    const { tags, subTasks, ...taskFields} = data;

    // Preparamos el payload base
    const createPayload = {...taskFields, userId: userId};

    // Si vienen etiquetas, aplicamos connectOrCreate
    if (tags && Array.isArray(tags) && tags.length > 0) {
        createPayload.tags = {
            connectOrCreate: tags.map(tagName => {
                const cleanName = tagName.trim().toLowerCase();
                return {
                    where: { name: cleanName },
                    create: { name: cleanName}
                };
            })
        }
    }

    // Si vienen subtareas, las creamos anidadas
    if (subTasks && Array.isArray(subTasks) && subTasks.length > 0) {
        createPayload.subTasks = {
            create: subTasks.map(title => ({ title }))
        }
    }
    
    // Guardamos en prisma e incluimos las relaciones en el retorno
    return await prisma.task.create({
        data: createPayload,
        include: {
            tags: true,
            subTasks: true,
        },
    });
}

// edicion de task
export const updateTask = async (userId, id, data) => {
    
    const { tags, subTasks, ...taskFields } = data;

    const updatePayload = { ...taskFields };

    // Manejo de actualizacion de etiquetas (reemplazo completo)
    if (tags && Array.isArray(tags)) {
        updatePayload.tags = {
            set: [], //  Limpia las conexiones anteriores de esta tarea
            connectOrCreate: tags.map(tagName => { // Conecta o crea las nuevas
                const cleanName = tagName.trim().toLowerCase();
                return {
                    where: { name: cleanName },
                    create: { name: cleanName }
                };
            })
        };
    }

    // Manejo de creacion de subtareas anidadas si vienen en data
    if (subTasks && Array.isArray(subTasks) && subTasks.length > 0) {
        updatePayload.subTasks = {
            create: subTasks.map(title => ({ title }))
        };
    }
    
    return await prisma.task.update({
        where: {
            id: id,
            userId: userId
        },
        data: updatePayload,
        include: {
            tags: true,
            subTasks: true,
        }
    });
};

// buscar task por id
export const findByIdAndUserId = async (id, userId) => {
    return await prisma.task.findFirst({
        where: {
            id: id,
            userId: userId,
            isDeleted: false
        },
        include: {
            tags: true,
            subTasks: true,
        },
    });
}

// buscar todas por id de usuario
export const findByUserId = async (userId) => {
    return await prisma.task.findMany({
        where: {
            userId: userId,
            isDeleted: false
        },
        include: {
            tags: true,
            subTasks: true,
        },
    });
}

export const getTasksForStandup = async (userId) => {
    // Calculamos el timestap exacto de hace 24 horas
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    return await prisma.task.findMany({
        where: {
            userId: userId,
            isDeleted: false,
            updatedAt: {
                gte: twentyFourHoursAgo
            }
        },
        include: {
            subTasks: {
                select: {
                    id: true,
                    title: true,
                    completed: true
                }
            },
            tags: {
                select: {
                    name: true
                }
            }
        },
        orderBy: {
            updatedAt: 'desc'
        }
    })
}