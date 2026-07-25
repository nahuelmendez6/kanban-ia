/**
 * El archivo server.js es el punto de entrada de la aplicación:
 *  - Inicializa servidor
 *  - Configura express
 *  - Conecta prisma
 *  - Define los endpoints
 *  - Escucha peticiones de clientes
 */

// Importacion de dependencias
import express from 'express';
import { PrismaClient } from '@prisma/client';

import {errorHandler} from './middleware/error.middleware.js';
import { globalRateLimiter } from './middleware/rate.limit.middleware.js';

// Importacion de rutas
import authRoutes from './routes/auth.routes.js';

import taskRoutes from './routes/task.routes.js';

import subTaskRoutes from './routes/sub.task.routes.js';

// Instancia de express
// la variable app representa a la api
const app = express();

// Instancia de prisma
const prisma = new PrismaClient();

// Middleware
// se utiliza para transformar a un objeto JS todo JSON que reciba la api
app.use(express.json());

// rate limiter global
app.use(globalRateLimiter);


// Primera ruta
/**
 * req -> objeto request. Puede contener:
 *  - parametros: req.params
 *  - query: req.query
 *  - body: req.body
 *  - headers: req.headers
 * 
 * res -> obeto response. Sirve para responder:
 *  - res.send()
 *  - res.status()
 *  - res.json()
 */
app.get('/', (req, res) => {
    res.json({
        status: 'API running'
    });
});


// Definicion de rutas
app.use('/auth', authRoutes);

app.use('/tasks', taskRoutes);

app.use('/subtasks', subTaskRoutes);



// middleware de manejo de errores
app.use(errorHandler);

// aca deberia poner un endpont que funcione para testear la DB

// Puerto
const port = process.env.PORT || 4000;

// Incialización del servidor
app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on port ${port}`);
});