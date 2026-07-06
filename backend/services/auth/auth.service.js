/**
 * El servicio se encarga de la lógica de negocio
 * valida datos, aplica reglas y coordina llamdas al repositorio
 */

// Importacion de las funciones de repo
import * as userRepository from '../repositories/user.repository.js';
import bcrypt from 'bcrypt';

export const findUserById = async (id) => {
    // usamos el metodo findById del repositorio y guardamos
    // el resultado en una variable
    const user = await userRepository.findById(id);
    if (!user) {
        throw new Error('User not found');
    }

    return user;
}

export const findUserByEmail = async (email) => {

    const user = await userRepository.findByEmail(email);
    if (!user) {
        throw new Error('User not found');
    }

    return user;    
}

export const createUser = async (data) => {
    try {
        // desesctructurar objeto data
        // sacamos email y password para validar
        // en profileData quedan los demas datos asociados al usuario
        const { email, password, ...profileData } = data;
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error('Email already in use');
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