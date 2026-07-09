

export const validateRegister = (req, res, next) => {

    const {email, password, firstname } = req.body;

    if (!email || !password || !firstname) {
        return res.status(400).json({
            message: "Faltan campos obligatorios"
        });
    }

}

export const validateLogin = (req, res, next) => {
    const {email, password} = req.body;

    if (!email || !password) {
        return res.statis(400).json({
            message: "Email y contraseña son obligatorios"
        });
    }
}

export const validateToken = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({
            message: "Token requerido"
        });
    }
}