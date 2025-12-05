
function VehiculoResponse(v){
    return {
        id_vehiculo: v.id_vehiculo,
        placa: v.placa,
        tipo: v.tipo_vehiculo,
        marca: v.marca,
        modelo: v.modelo,
        color: v.color,
        nro_puertas: v.nro_puertas,
        observaciones: v.observaciones,
        fecha_creacion: v.fecha_creacion,
    }
};

function VehiculoMResponse(v){
    if (!v) return null;

    return {
        id_vehiculo: v.id_vehiculo,
        placa: v.placa,
        tipo_vehiculo: v.tipo_vehiculo,
        marca: v.marca,
        modelo: v.modelo,
        nro_puertas: v.nro_puertas,
        observaciones: v.observaciones,
        estado: v.estado,
        fecha_creacion: v.fecha_creacion,

        propietario: {
            id_propietario: v.id_propietario,
            nombre: v.propietario_nombre ?? null,
            apellido: v.propietario_apellido ?? null,
            sexo: v.propietario_sexo ?? null
        }
    };
}

function VehiculoActivoResponse(v) {
    if (!v) return null;

    return {
        placa: v.placa,
        tipo_vehiculo: v.tipo_vehiculo,
        marca: v.marca,
        modelo: v.modelo,
        color: v.color,
    };
}

module.exports = {
    VehiculoResponse,
    VehiculoMResponse,
    VehiculoActivoResponse
};
