import jwt from 'jsonwebtoken';

export const validateRegister = (req, res, next) => {

    const {email, password, firstname } = req.body;

    if (!email || !password || !firstname) {
        return res.status(400).json({
            message: "Faltan campos obligatorios"
        });
    }

    next();

}

export const validateLogin = (req, res, next) => {
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email y contraseña son obligatorios"
        });
    }

    next();
}

export const validateToken = (req, res, next) => {
    // Extraemos el encabezado de autorizacion de la peticion
    const header = req.headers.authorization;

    // Verificamos que el encabezado exista y tenga el formato correcto
    if (!header || !header.startsWith("Bearer")) {
        return res.status(401).json({
            message: "Acceso denegado. Token no proporcionado o formato inválido"
        });
    }

    // Separamos el string 'Bearer <token>' y nos quedamos solo con la firma
    const token = header.split(' ')[1];

    try {
        // Verificamos la firma y expiracion del token usando la clave secreta
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Inyectamos los datos del usuario decodificado en el objeto request
        req.user = decoded;

        // Cedemos el control al siguiente middleware o controlador
        next();
    } catch (error) {
        // Si el token expiro, la firma no coincide, atajamos el error
        return res.status(401).json({
            message: "Acceso denegado. Token inválido o expirado"
        });
    }
}