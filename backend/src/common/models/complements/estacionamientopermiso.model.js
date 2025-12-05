const { pool } = require('../../../config/db.js');


const EstacionamientoPermisosModel = {

    async addTipo({ id_estacionamiento, tipo_vehiculo }) {
        const conn = await pool.getConnection();
        try {
            await conn.query(
                `INSERT INTO estacionamiento_permisos (id_estacionamiento, tipo_vehiculo)
                 VALUES (?,?)`,
                [id_estacionamiento, tipo_vehiculo]
            );
            return { id_estacionamiento, tipo_vehiculo };
        } finally { conn.release(); }
    },

    async getPermisos(id_estacionamiento) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT tipo_vehiculo FROM estacionamiento_permisos WHERE id_estacionamiento = ?`,
                [id_estacionamiento]
            );
            return rows;
        } finally { conn.release(); }
    },

    async deleteTipo(id_estacionamiento, tipo_vehiculo) {
        const conn = await pool.getConnection();
        try {
            await conn.query(
                `DELETE FROM estacionamiento_permisos 
                 WHERE id_estacionamiento = ? AND tipo_vehiculo = ?`,
                [id_estacionamiento, tipo_vehiculo]
            );
            return true;
        } finally { conn.release(); }
    }
};

module.exports = { EstacionamientoPermisosModel }