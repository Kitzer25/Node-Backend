// services/moderador.service.js
const { CredencialesModel } = require('../common/models/credenciales.model.js');
const { ModeradoresModel } = require('../common/models/moderadores.model.js');
const { AppError } = require('../common/utils/errors');

const { profileMResponseDTO } = require('../dtos/usuario/usuarioResponse.dto.js')

const ModeradorService = {

  async getById(id_moderador) {
    const moderador = await ModeradoresModel.findById(id_moderador);
    if (!moderador) throw new AppError('Moderador not found', 404);

    const credencial = await CredencialesModel.findById(moderador.id_credencial);
    if (!credencial) throw new AppError('Credenciales not found', 404);

    return profileMResponseDTO(credencial, moderador);
  },

  async update(id_moderador, data) {
    const moderador = await ModeradoresModel.findById(id_moderador);
    if (!moderador) throw new AppError('Moderador not found', 404);

    const modFields = {};
    if ('nombre' in data) modFields.nombre = data.nombre;
    if ('apellido' in data) modFields.apellido = data.apellido;

    const updatedModerador = await ModeradoresModel.update(id_moderador, modFields);

    const credFields = {};
    if ('password_hash' in data) credFields.password_hash = data.password_hash;
    if ('correo' in data) credFields.correo = data.correo;

    if (Object.keys(credFields).length > 0) {
      await CredencialesModel.update(moderador.id_credencial, credFields);
    }

    const updated = await this.getById(id_moderador);
    delete updated.password_hash;
    return updated;
  },

  async delete(id_moderador) {
    const moderador = await ModeradoresModel.findById(id_moderador);
    if (!moderador) throw new AppError('Moderador not found', 404);

    await CredencialesModel.delete(moderador.id_credencial);
    const deleted = await ModeradoresModel.delete(id_moderador);
    if (!deleted) throw new AppError('Failed to delete moderador', 500);

    return true;
  }

};

module.exports = { ModeradorService };
