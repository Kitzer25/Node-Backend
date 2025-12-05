const { VehiculosModel } = require('../../common/models/vehiculos.model');
const { EstacionamientosModel } = require('../../common/models/estacionamientos.model');

async function currencyParking(info, emitCb) {
  try {
    const est = await EstacionamientosModel.findById(info.estacionamiento);
    const veh = await VehiculosModel.findById(info.vehiculo);

    if (!est || !veh) return;

    if (info.autorizacion !== "Aprobado") return;

    const tipo = veh.tipo_vehiculo;
    const isEntrada = info.peticion === "Entrada";
    const isSalida  = info.peticion === "Salida";

    const cambios = {};

    if (isEntrada) {
      if (tipo === "Automovil") {
        if (est.ocupados_auto >= est.capacidad_auto) return;
        cambios.ocupados_auto = est.ocupados_auto + 1;
      }

      if (tipo === "Motocicleta") {
        if (est.ocupados_moto >= est.capacidad_moto) return;
        cambios.ocupados_moto = est.ocupados_moto + 1;
      }

      if (tipo === "Bicicleta") {
        if (est.ocupados_bici >= est.capacidad_bici) return;
        cambios.ocupados_bici = est.ocupados_bici + 1;
      }
    }

    if (isSalida) {
      if (tipo === "Automovil") {
        cambios.ocupados_auto = Math.max(0, est.ocupados_auto - 1);
      }

      if (tipo === "Motocicleta") {
        cambios.ocupados_moto = Math.max(0, est.ocupados_moto - 1);
      }

      if (tipo === "Bicicleta") {
        cambios.ocupados_bici = Math.max(0, est.ocupados_bici - 1);
      }
    }

    if (Object.keys(cambios).length === 0) return;

    const update = await EstacionamientosModel.update(est.id_estacionamiento, cambios);

    if (emitCb) emitCb("parking:update", update)

  } catch (err) {
    console.error("Error al actualizar estacionamiento:", err);
    throw err;
  }
}

module.exports = {
    currencyParking
};