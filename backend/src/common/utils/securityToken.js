const jwt = require('jsonwebtoken');

function generateAccessToken(user) {
    return jwt.sign(
        {
            id_conductor: user.id_conductor,
            correo: user.correo,
            rol: user.rol,
        },
        process.env.SECRET_JWT,
        { expiresIn: '1h' }
    );
}
