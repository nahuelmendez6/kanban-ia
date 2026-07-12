import * as authService from '../services/auth/auth.service.js';

export const registerUser = async (req, res, next) => {
    try {
        // extracción del body de request
        const data = req.body;

        // creacion de usuario (delegacion a authService)
        const user = await authService.registerUser(data);

        // devolvemos codigo 201 y un objeto con el nuevo usuario
        res.status(201).json(user);
    } catch (error) {
        // se envia el error al middleware de manejo de errores
        next(error);
    }
}

export const login = async (req, res, next) => {
    try {
        // extraccion del body de la request
        // desecttruramos email y password
        const {email, password} = req.body;

        // llamaos al servicio de login de authService
        const result = await authService.login(email, password);

        // retornamos codigo de estado y objeto devuelto por login()
        return res.status(200).json(result);
        
    } catch (error) {
        next(error);
    }
}