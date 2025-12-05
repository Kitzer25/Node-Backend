const { RegistroModel } = require('../../common/models/complements/registro.model');
const { PorterosModel } = require('../../common/models/porteros.model');
const { DataCreate, DataRegister } = require('../complements/userLocateData');

const RegistroService = {
    async create(id_portero, data) {
        try {
            const portero = await PorterosModel.findById(id_portero);
            if (!portero) throw { message: "Portero no encontrado" };

            const payload = await DataCreate({
                ...data,
                id_portero
            });

            const newRegistro = await RegistroModel.create({
                id_conductor: payload.conductor.id_conductor,
                id_vehiculo: payload.vehiculo.id_vehiculo,
                id_estacionamiento: payload.estacionamiento.id_estacionamiento,
                id_portero,
                autorizacion: data.autorizacion,
                tipo_registro: data.tipo_registro,
                observaciones: data.observaciones ?? null,
            });

            return newRegistro;

        } catch (err) {
            throw err;
        }
    },

    async getAll() {
        const auth = await RegistroModel.findAll();
        const result = await Promise.all(
            auth.map(reg => DataRegister(reg))
        );
        return result;
    },

    async getMyReg(id_portero){
        const auth = await RegistroModel.findByportero(id_portero);
        const result = await Promise.all(
            auth.map(reg => DataRegister(reg))
        );
        return result;
    },

    async getById(id) {
        const registro = await RegistroModel.findById(id);
        if (!registro) {
            const err = new Error("Registro no encontrado");
            err.status = 404;
            throw err;
        }
        return registro;
    }
};

module.exports = { RegistroService };
