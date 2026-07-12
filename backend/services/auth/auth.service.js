/**
 * El servicio se encarga de la lógica de negocio
 * valida datos, aplica reglas y coordina llamdas al repositorio
 */

// Importacion de las funciones de repo
import * as userRepository from '../../repositories/user.repository.js';
import * as sessionRepository from '../../repositories/session.repository.js';
import bcrypt from 'bcrypt';

import jwt from 'jsonwebtoken';

export const registerUser = async (data) => {
    try {
        // desesctructurar objeto data
        // sacamos email y password para validar
        // en profileData quedan los demas datos asociados al usuario
        const { email, password, ...profileData } = data;
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error('Email already in use', 409);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // creamos objeto de usuario
        const userData = {
            email,
            password: hashedPassword,
            ...profileData,
        };

        // creamos nuevo usuario en la db
        const user = await userRepository.create(userData);

        return user;
    } catch (error) {

    }
}

export const login = async (email, password, meta = {}) => {

    // Desectructuramos metadata
    const { ip, userAgent } = meta;

    try {
        // 1. Extracción de credenciales
        const user = await userRepository.findByEmail(email);
        // 2. Si no existe retornamos error
        if (!user) {
            await sessionRepository.recordLoginLog({ip, userAgent, success: false, userId: null });
            throw new Error('Invalid credentials')
        }
        // 3. Si el usuario existe comparmos la contraseña enviada con la contraseña guardada
        if (!await bcrypt.compare(password, user.password)) {
            await sessionRepository.recordLoginLog({ip, userAgent, success: false, userId: user.id });
            throw new Error('Invalid credentials', 401)
        }

        await sessionRepository.recordLoginLog({ip, userAgent, success: true, userId: user.id });

        // 5. Generación de JWT firmado con jwt.sign(...)
        // payload del usuario para el JWT
        const userPayload = {
            id_user: user.id,
            email: user.email
        }

        const token = jwt.sign(
            {...userPayload},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN || '24h'}
        )

        return { user: userPayload, token};

    } catch (error) {
        throw error;
    }
}