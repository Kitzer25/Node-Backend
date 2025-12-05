const { ParkingService } = require('../services/estacionamiento.service');

const EstacionamientoController = {

    async list(req, res, next) {
        try {
            const estacionamientos = await ParkingService.getAll();
            return res.json({
                total: estacionamientos.length,
                estacionamientos
            });
        } catch (err) { next(err); }
    },

    async getOne(req, res, next) {
        try {
            const id = Number(req.params.id);
            const estacionamiento = await ParkingService.getById(id);
            return res.json(estacionamiento);
        } catch (err) { next(err); }
    },

    async create(req, res, next) {
        try {
            const id_moderador = req.user.id_moderador;
            const created = await ParkingService.create(id_moderador, req.body);
            return res.status(201).json(created);
        } catch (err) { next(err); }
    },

    async update(req, res, next) {
        try {
            const id = Number(req.params.id);
            const id_moderador = req.user.id_moderador;

            const updated = await ParkingService.update(id, id_moderador, req.body);

            return res.json(updated);

        } catch (err) { next(err); }
    },

    async delete(req, res, next) {
        try {
            const id = Number(req.params.id);
            const id_moderador = req.user.id_moderador;

            const deleted = await ParkingService.delete(id, id_moderador);

            return res.json({ message: "Eliminado correctamente" });

        } catch (err) { next(err); }
    }
};

module.exports = { EstacionamientoController };
