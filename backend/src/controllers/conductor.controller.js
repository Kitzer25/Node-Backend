const { Json } = require('sequelize/lib/utils');
const { DriverService } = require('../services/conductor.service.js');

const UserController = {
    async me(req, res, next) {
        try {
            const profile = await DriverService.getProfile(req.user.id_conductor);
            res.json(profile);
        } catch (err) { next(err); }
    },

    async patchMe(req, res, next) {
        try {
            const updated = await DriverService.updateProfile(req.user.id_conductor, req.body);
            res.json(updated);
        } catch (err) { next(err); }
    },

    async deleteMe(req, res, next) {
        try {
            await DriverService.deleteProfile(req.user.id_conductor);
            res.json({ message: 'Cuenta eliminada' });
        } catch (err) { next(err); }
    },

    // MODERADOR
    async getAll(req, res, next) {
        try {
            res.json(await DriverService.getAll());
        } catch (err) { next(err); }
    },

    async getById(req, res, next) {
        try {
            const data = await DriverService.getByIdWithVehicles(parseInt(req.params.id));
            if (!data) return res.status(404).json({ message: "Conductor no encontrado" });
            res.json(data);
        } catch (err) { next(err); }
    }
};

module.exports = { UserController };
