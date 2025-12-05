const { ConductoresModel } = require('../../common/models/conductores.model');
const { VehiculosModel } = require('../../common/models/vehiculos.model');
const { EstacionamientosModel } = require('../../common/models/estacionamientos.model');
const { PorterosModel } = require('../../common/models/porteros.model');

const { dataLocateResponse, dataRegResponse } = require('../../dtos/multientity/dataLocate.dto');
const { currencyParking } = require('../complements/parkLogic');
const { emitSimple } = require('./emitter');

async function DataLocate(data) {
    try {
        const conductor = await ConductoresModel.findByDni(data.usuario.dni);
        if (!conductor) throw { message: "Conductor no registrado" };

        const vehiculo = await VehiculosModel.findByPlaca(data.usuario.placa);
        if (!vehiculo) throw { message: "Vehículo no registrado" };

        const estacionamiento = await EstacionamientosModel.findById(data.estacionamiento);
        if (!estacionamiento) throw { message: "Estacionamiento no encontrado" };

        const peticion = data.estado;
        if (peticion !== 'Entrada' && peticion !== 'Salida')
            throw { message: "Petición inválida" };

        return await dataLocateResponse(conductor, vehiculo, estacionamiento, peticion);

    } catch (err) {
        throw err;
    }
}

async function DataRegister(data) {
  try {
        const conductor = await ConductoresModel.findByDni(data.id_conductor);
        if (!conductor) throw { message: "Conductor no registrado" };

        const vehiculo = await VehiculosModel.findByPlaca(data.id_vehiculo);
        if (!vehiculo) throw { message: "Vehículo no registrado" };

        const estacionamiento = await EstacionamientosModel.findById(data.id_estacionamiento);
        if (!estacionamiento) throw { message: "Estacionamiento no encontrado" };

        const portero = await PorteroModel.findById(data.id_portero);
        if (!portero) throw { message: "Portero no encontrado" };

        if (!["Entrada", "Salida"].includes(data.tipo_registro))
        throw { message: "Petición inválida" };

        return await dataRegResponse(
        conductor,
        vehiculo,
        estacionamiento,
        portero,
        ...data
        );
  } catch (err) {
    throw err;
  }
}

async function DataCreate(data) {
  try {
    const conductor = await ConductoresModel.findByDni(data.usuario.dni);
    if (!conductor) throw { message: "Conductor no registrado" };

    const vehiculo = await VehiculosModel.findByPlaca(data.usuario.placa);
    if (!vehiculo) throw { message: "Vehículo no registrado" };

    const estacionamiento = await EstacionamientosModel.findById(data.id_estacionamiento);
    if (!estacionamiento) throw { message: "Estacionamiento no encontrado" };

    const portero = await PorterosModel.findById(data.id_portero);
    if (!portero) throw { message: "Portero no encontrado" };

    if (!["Entrada", "Salida"].includes(data.tipo_registro))
      throw { message: "Petición inválida" };

    await currencyParking({
      estacionamiento: estacionamiento.id_estacionamiento,
      vehiculo: vehiculo.id_vehiculo,
      autorizacion: data.autorizacion,
      peticion: data.tipo_registro
    }, emitSimple);

    return {
      conductor,
      vehiculo,
      estacionamiento,
      portero
    };

  } catch (err) {
    throw err;
  }
}

module.exports = {
    DataLocate,
    DataRegister,
    DataCreate
};