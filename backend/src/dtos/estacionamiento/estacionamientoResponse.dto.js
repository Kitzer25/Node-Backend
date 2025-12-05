
function createEstacionamientoResponseDTO(estacionamiento) {
    return {
        id_moderador: estacionamiento.id_moderador,
        nombre: estacionamiento.nombre,
        fecha_creacion: estacionamiento.fecha_creacion,
        capacidad_auto: estacionamiento.capacidad_auto,
        capacidad_moto: estacionamiento.capacidad_moto,
        capacidad_bici: estacionamiento.capacidad_bici,
        estado: estacionamiento.estado,
    }
}

module.exports = createEstacionamientoResponseDTO;