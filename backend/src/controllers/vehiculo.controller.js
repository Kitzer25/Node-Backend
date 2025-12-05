const { VehiculoService } = require("../services/vehiculo.service");


const VehiculoController = {
    async create(req, res, next) {
        try {
            const vehiculo = await VehiculoService.createVehiculo(
                req.user.id_conductor,
                req.body
            );
            res.status(201).json(vehiculo);
        } catch (err) { throw err; }
    },

    async list(req, res, next) {
        try {
            const vehiculos = await VehiculoService.listByConductor(
                req.user.id_conductor
            );
            res.json(vehiculos);
        } catch (err) { throw err; }
    },

    async listAll(req, res, next){
        try{
            res.json(await VehiculoService.listAll);
        } catch (err) { throw err; }
    },

    async getOne(req, res, next) {
        try {
            const vehiculo = await VehiculoService.getByIdIfOwned(
                parseInt(req.params.id),
                req.user.id_conductor
            );
            res.json(vehiculo);
        } catch (err) { throw err; }
    },

    async patch(req, res, next) {
        try {
            const vehiculo = await VehiculoService.updateVehiculo(
                parseInt(req.params.id),
                req.user.id_conductor,
                req.body
            );
            res.json(vehiculo);
        } catch (err) { throw err; }
    },

    async remove(req, res, next) {
        try {
            await VehiculoService.deleteVehiculo(
                parseInt(req.params.id),
                req.user.id_conductor
            );
            res.json({ message: "Vehículo eliminado" });
        } catch (err) { throw err; }
    }
};

module.exports = { VehiculoController };
