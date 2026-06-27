/**
 * El archivo prisma.js crea uns instancia del cliente Prisma lo que 
 * permite una conexión a la base de datos.
 * 
 * Para la instancia de Prisma se debe seguir el patrón Singleton. Esto es crucial
 * para evitar la importación individual de prisma en cada archivo que necesite usarlo.
 * 
 * Se instancia y crea una única vez, cada parte del la app que lo necesite solo importa
 * la instacia creada
 */

// prisma
import { PrismaClient } from '@prisma/client';

// 1. Declaramos una función que crea la instancia del cliente
const prismaClientSingleton = () => {
    return new PrismaClient({
        log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error']: ['error'],
    })
}

// 2. Accedemos al objeto global
const globalForPrisma = globalThis;

// 3. Si ya existe una instancia en el objeto global, la reutilizamos; si no la creamos
export const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

// 4. Si no estamos en producción, guardamos la instacia en el objeto global
// Esto evita que se creen nuevas conexiones cada vez que se edita un archivo
if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}