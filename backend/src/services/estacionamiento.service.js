const { EstacionamientosModel } = require('../common/models/estacionamientos.model');
const { ModeradoresModel } = require('../common/models/moderadores.model');

const createResponseDTO = require('../dtos/estacionamiento/estacionamientoResponse.dto')

const allowedFields = [
    "nombre",
    "capacidad_auto",
    "capacidad_moto",
    "capacidad_bici",
    "estado"
];

const ParkingService = {

    async create(id_moderador, data) {

        const moderador = await ModeradoresModel.findById(id_moderador);
        if (!moderador)
            throw { status: 404, message: "Moderador no encontrado" };

        const estacionamiento = await EstacionamientosModel.create({
            id_moderador,
            ...data,
            ocupados_auto: data.capacidad_auto,
            ocupados_moto: data.capacidad_moto,
            ocupados_bici: data.capacidad_bici
        });

        return createResponseDTO(estacionamiento);
    },

    async getAll() {
        return EstacionamientosModel.getAll();
    },

    async getById(id_estacionamiento) {
        const estacionamiento = await EstacionamientosModel.findById(id_estacionamiento);

        if (!estacionamiento)
            throw { status: 404, message: "Estacionamiento no encontrado" };

        return estacionamiento;
    },

    async update(id_estacionamiento, id_moderador, data) {

        const estacionamiento = await this.getById(id_estacionamiento);

        if (estacionamiento.id_moderador !== id_moderador)
            throw { status: 403, message: "No puedes modificar estacionamientos de otro moderador" };

        const cleanData = {};
        Object.keys(data).forEach(k => {
            if (allowedFields.includes(k))
                cleanData[k] = data[k];
        });

        const updated = await EstacionamientosModel.update(id_estacionamiento, cleanData);

        return updated;
    },

    async delete(id_estacionamiento, id_moderador) {

        const estacionamiento = await this.getById(id_estacionamiento);

        if (estacionamiento.id_moderador !== id_moderador)
            throw { status: 403, message: "No puedes eliminar estacionamientos de otro moderador" };

        return await EstacionamientosModel.delete(id_estacionamiento);
    }
};

module.exports = { ParkingService };
