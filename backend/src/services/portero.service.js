const { CredencialesModel } = require("../common/models/credenciales.model.js");
const { PorterosModel } = require("../common/models/porteros.model.js");

const { profilePResponseDTO } = require('../dtos/usuario/usuarioResponse.dto.js');

const PorteroService = {
    
    async getProfile(id_portero) {
        const portero = await PorterosModel.findById(id_portero);
        if (!portero) return { message: "Perfil no ubicado" };

        const cred = await CredencialesModel.findById(portero.id_credencial);

        return profilePResponseDTO(cred, portero);
    },

    async getAll() {
        return await PorterosModel.getAll();
    },

    async getById(id_portero) {
        const portero = await PorterosModel.findById(id_portero) 
        if (!portero) return { message: "Portero no encontrado"};
        
        const cred = await CredencialesModel.findById(portero.id_credencial);
        
        return profilePResponseDTO(cred, portero);
    },

    async updateProfile(id_portero, data) {
        try {
            const conductor = await PorterosModel.findById(id_portero);
            if (!conductor) return null;

            const allowedDriverFields = ["nombre", "apellido", "sexo"];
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
                await ConductoresModel.update(id_portero, updateDriver);
            }

            return await this.getProfile(id_portero);

        } catch (err) {
            console.error("Error en updateProfile:", err);
            throw { status: 500, message: "Error al actualizar el perfil" };
        }
    },


    async delete(id_portero) {
        const portero = await PorterosModel.findById(id_portero);
        if (!portero) return false;

        await PorterosModel.delete(id_portero);
        await CredencialesModel.delete(portero.id_credencial);

        return true;
    },

    async getByCredencial(id_credencial) {
        return await PorterosModel.getByCredencial(id_credencial);
    }
};

module.exports = { PorteroService };
