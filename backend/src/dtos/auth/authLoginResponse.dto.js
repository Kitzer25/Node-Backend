
module.exports = function authLoginResponseDTO(credencial, token) {
    return {
        accessToken: token,
        user: {
            correo: credencial.correo,
            rol: credencial.rol
        }
    };
};
