const { RegistroService } = require('../../services/complements/registro.service');

const RegistroController = {
    async create(req, res, next) {
        try {
            const registro = await RegistroService.create(req.body);
            return res.status(201).json({ registro });
        } catch (err) {
            next(err);
        }
    },

    async list(req, res, next) {
        try {
            const registros = await RegistroService.getAll();
            return res.status(200).json({ registros });
        } catch (err) {
            next(err);
        }
    },

    async getMyReg(req, res, next) {
        try{
            const registros = await RegistroService.getMyReg(req.user.id_portero);
            return res.status(200).json({ registros });
        } catch(err){throw err;}
    },

    async getById(req, res, next) {
        try {
            const registro = await RegistroService.getById(req.params.id);
            return res.status(200).json({ registro });
        } catch (err) {
            next(err);
        }
    }
};

module.exports = { RegistroController };
