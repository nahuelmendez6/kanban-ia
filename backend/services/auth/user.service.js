import * as userRepository from '../repositories/user.repository.js';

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