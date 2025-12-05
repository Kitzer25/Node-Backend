
function profileResponseDTO(credencial, usuario) {
    return {
        correo: credencial.correo,
        dni: usuario.dni,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        sexo: usuario.sexo,
        registrado: Boolean(usuario.registrado),
        fecha_creacion: usuario.fecha_creacion
    };
};

function profilePResponseDTO(credencial, usuario){
    return {
        correo: credencial.correo,
        dni: usuario.dni,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        sexo: usuario.sexo,
        turno: usuario.turno,
        registrado: Boolean(usuario.registrado),
        fecha_creacion: usuario.fecha_creacion
    };
}

function profileMResponseDTO(credencial, usuario){
    return {
        correo: credencial.correo,
        nombre: usuario.nombre,
        apellido: usuario.apellido
    }
}

module.exports = {
    profileResponseDTO,
    profilePResponseDTO,
    profileMResponseDTO
};