const { ModeradorService } = require('../services/moderador.service');
const { AppError } = require('../common/utils/errors');

const ModeradorController = {

  // GET /moderador/me
  async me(req, res) {
    try {
      const id_moderador = req.user?.id_moderador;
      if (!id_moderador) throw new AppError('Unauthorized', 401);

      const me = await ModeradorService.getById(id_moderador);
      res.json(me);
    } catch (err) {
      res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
    }
  },

  // PATCH /moderador/me
  async updateMe(req, res) {
    try {
      const id_moderador = req.user?.id_moderador;
      if (!id_moderador) throw new AppError('Unauthorized', 401);

      const updated = await ModeradorService.update(id_moderador, req.body);
      res.json(updated);
    } catch (err) {
      res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
    }
  },

  // DELETE /moderador/me
  async deleteMe(req, res) {
    try {
      const id_moderador = req.user?.id_moderador;
      if (!id_moderador) throw new AppError('Unauthorized', 401);

      await ModeradorService.delete(id_moderador);
      res.json({ message: 'Account deleted' });
    } catch (err) {
      res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
    }
  }

};

module.exports = { ModeradorController };
