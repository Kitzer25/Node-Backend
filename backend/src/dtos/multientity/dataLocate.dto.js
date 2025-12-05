async function dataLocateResponse(u, v, e, estado) {

    const rstd = dataLocateLogic(u, v, e, estado)

    return {
        conductor: `${u.nombre} ${u.apellido}`,
        dni: u.dni,
        vehiculo: {
            placa: v.placa,
            marca: v.tipo_vehiculo,
            modelo: v.modelo,
            color: v.color
        },
        estacionamiento: {
            peticion: estado,
            nombre: e.nombre,
            capacidad: `${rstd.restante} / ${rstd.total}`
        }
    };
}


async function dataRegResponse(u, v, e, p, data){

    return {
        identificador: data.id_ingreso,
        horario: data.hora_ingreso,
        peticion: data.tipo_registro,
        autorizacion:  data.autorizacion,
        observaciones: data.observaciones,
        conductor: {
            nombres: `${u.nombre} ${u.apellido}`,
            dni: u.dni,
            sexo: u.sexo
        },
        vehiculo: {
            placa: v.placa,
            tipo_vehiculo: v.tipo_vehiculo,
            marca: v.marca,
        },
        estacionamiento: {
            nombre: e.nombre,
        },
        portero: {
            nombres: `${p.nombre} ${p.apellido}`,
            dni: p.dni,
            turno: p.turno
        },
    };
}


function dataLocateLogic(u, v, e, estado) {
    if (!u || !v || !e || !estado)
        return { message: "Información incompleta" };

    if (v.tipo_vehiculo === 'Automovil') {
        return calcular(e.capacidad_auto, e.ocupados_auto);
    }

    if (v.tipo_vehiculo === 'Motocicleta') {
        return calcular(e.capacidad_moto, e.ocupados_moto);
    }

    return calcular(e.capacidad_bici, e.ocupados_bici);
}

function calcular(total, ocupados) {
    return {
        restante: total - ocupados,
        total
    };
}

module.exports = {
    dataLocateResponse,
    dataRegResponse
};