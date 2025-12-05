const { PorteroService } = require("../services/portero.service.js");
const { AuthService } = require('../services/auth.service.js')

const PorteroController = {

    async me(req, res, next) {
        try {
            const profile = await PorteroService.getProfile(req.user.id_portero);
            res.json(profile);
        } catch (err) { next(err); }
    },


    //MODERADOR
    async getAll(req, res) {
        try {
            const data = await PorteroService.getAll();
            res.json(data);
        } catch (error) {
            console.error("Error getAll porteros:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    async getById(req, res) {
        try {
            const data = await PorteroService.getById(req.params.id);
            if (!data) return res.status(404).json({ message: "Portero not found" });
            res.json(data);
        } catch (error) {
            console.error("Error getById portero:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    async create(req, res) {
        try {
            const data = await AuthService.registerPortero(req.body);
            res.status(201).json(data);
        } catch (error) {
            console.error("Error create portero:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    async update(req, res) {
        try {
            const updated = await PorteroService.update(req.params.id, req.body);
            if (!updated) return res.status(404).json({ message: "Portero not found" });
            res.json(updated);
        } catch (error) {
            console.error("Error update portero:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    async delete(req, res) {
        try {
            const deleted = await PorteroService.delete(req.params.id);
            if (!deleted) return res.status(404).json({ message: "Portero not found" });
            res.json({ message: "Deleted successfully" });
        } catch (error) {
            console.error("Error delete portero:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

};

module.exports = { PorteroController };
