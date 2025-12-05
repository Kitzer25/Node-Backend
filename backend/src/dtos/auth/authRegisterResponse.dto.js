
module.exports = function authRegisterResponseDTO(credencial, usuario ) {
    return {
        correo: credencial.correo,
        user: {
            
            nombre: usuario.nombre,
            apellido: usuario.apellido,
        },
        message: 'Usuario creado exitosamente',
    };
};
