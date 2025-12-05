const { VehiculosModel } = require("../common/models/vehiculos.model");
const { VehiculoResponse, VehiculoMResponse } = require("../dtos/vehiculo/vehiculoResponse.dto.js");

const allowedFields = [
    "placa", "tipo_vehiculo", "marca", "modelo", "color",
    "nro_puertas", "observaciones"
];

const VehiculoService = {

    async createVehiculo(id_conductor, data) {
        const count = await VehiculosModel.countByConductor(id_conductor);
        const placa = await VehiculosModel.findByPlaca(data.placa);

        if (placa) 
            throw { status: 400, message: "Placa ya registrada" } 

        if (count >= 4)
            throw { status: 400, message: "Máximo 4 vehículos permitidos" };

        const vehiculo = await VehiculosModel.create({
            id_propietario: id_conductor,
            ...data
        });

        const withOwner = await VehiculosModel.findWithOwner(vehiculo.id_vehiculo);
        return VehiculoResponse(withOwner);
    },

    
    async listByConductor(id_conductor) {
        const rows = await VehiculosModel.findByConductor(id_conductor);
        return rows.map(VehiculoResponse);
    },

    
    async listAll() {
        const rows = await VehiculosModel.findAllWithOwners();
        return rows.map(VehiculoMResponse);
    },


    async getByIdIfOwned(id_vehiculo, id_conductor) {
        const vehiculo = await VehiculosModel.findById(id_vehiculo);

        if (!vehiculo)
            throw { status: 404, message: "Vehículo no encontrado" };

        if (vehiculo.id_propietario !== id_conductor)
            throw { status: 403, message: "No autorizado" };

        return vehiculo;
    },

    
    async updateVehiculo(id_vehiculo, id_conductor, data) {

        await this.getByIdIfOwned(id_vehiculo, id_conductor);

        const cleanData = {};
        Object.keys(data).forEach(k => {
            if (allowedFields.includes(k)) cleanData[k] = data[k];
        });

        if (cleanData.tipo_vehiculo && cleanData.tipo_vehiculo !== "Automovil") {
            cleanData.nro_puertas = null;
        }

        const withOwner = await VehiculosModel.findWithOwner(id_vehiculo);

        return VehiculoResponse(withOwner);
    },

    
    async deleteVehiculo(id_vehiculo, id_conductor) {
        await this.getByIdIfOwned(id_vehiculo, id_conductor);
        return VehiculosModel.delete(id_vehiculo);
    }
};

module.exports = { VehiculoService };