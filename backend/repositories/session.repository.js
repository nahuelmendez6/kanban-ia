import { prisma } from '../config/prisma.js';

export const recordLoginLog = async (data) => {
    return await prisma.loginLog.create({
        data: data,
    });
}