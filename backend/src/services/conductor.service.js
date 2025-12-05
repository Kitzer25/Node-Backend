const bcrypt = require('bcryptjs');
const { CredencialesModel } = require('../common/models/credenciales.model.js');
const { ConductoresModel } = require('../common/models/conductores.model.js');
const { VehiculosModel } = require('../common/models/vehiculos.model.js');

const { profileResponseDTO } = require('../dtos/usuario/usuarioResponse.dto.js');
const { VehiculoActivoResponse } = require('../dtos/vehiculo/vehiculoResponse.dto.js')

const DriverService = {
    async getProfile(id_conductor) {
        const conductor = await ConductoresModel.findById(id_conductor);
        if (!conductor) return null;

        const credenciales = await CredencialesModel.findById(conductor.id_credencial);

        let vehiculoActivo = null;

        if (conductor.vehiculo_activo) {
            vehiculoActivo = await VehiculosModel.findWithOwner(conductor.vehiculo_activo);
        }

        return {
            ...profileResponseDTO(credenciales, conductor),
            vehiculo_activo: vehiculoActivo ? VehiculoActivoResponse(vehiculoActivo) : null
        };
    },
    

    async updateProfile(id_conductor, data) {
        try {
            const conductor = await ConductoresModel.findById(id_conductor);
            if (!conductor) return null;

            const allowedDriverFields = ["dni", "nombre", "apellido", "sexo"];
            const updateDriver = {};
            const updateCred = {};

            if (data.correo) updateCred.correo = data.correo;

            if (data.password) {
                updateCred.password_hash = await bcrypt.hash(data.password, 10);
            }

            if (Object.keys(updateCred).length > 0) {
                await CredencialesModel.update(conductor.id_credencial, updateCred);
            }

            allowedDriverFields.forEach(f => {
                if (data[f] !== undefined) updateDriver[f] = data[f];
            });

            if (Object.keys(updateDriver).length > 0) {
                await ConductoresModel.update(id_conductor, updateDriver);
            }

            // --- 4. Retornar perfil actualizado ---
            return await this.getProfile(id_conductor);

        } catch (err) {
            console.error("Error en updateProfile:", err);
            throw { status: 500, message: "Error al actualizar el perfil" };
        }
    },


    async deleteProfile(id_conductor) {
        const conductor = await ConductoresModel.findById(id_conductor);
        if (!conductor) return false;

        await VehiculosModel.deleteByPropietario(id_conductor);

        await ConductoresModel.delete(id_conductor);
        await CredencialesModel.delete(conductor.id_credencial);

        return true;
    },

    async getAll() {
        return ConductoresModel.getAll();
    },

    async getByIdWithVehicles(id_conductor) {
        const conductor = await ConductoresModel.findById(id_conductor);
        if (!conductor) return null;

        conductor.vehiculos = await ConductoresModel.getVehicles(id_conductor);
        return conductor;
    },


    async setActiveVehicle(id_conductor, id_vehiculo) {
        const vehiculo = await VehiculosModel.findById(id_vehiculo);

        if (!vehiculo)
            throw { status: 404, message: "Vehículo no encontrado" };

        if (vehiculo.id_propietario !== id_conductor)
            throw { status: 403, message: "No autorizado" };

        await ConductoresModel.update(id_conductor, {
            vehiculo_activo: id_vehiculo
        });

        return { message: "Vehículo activo actualizado" };
    }

};

module.exports = { DriverService };
