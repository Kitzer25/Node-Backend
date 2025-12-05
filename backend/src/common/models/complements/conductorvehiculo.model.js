const { pool } = require('../../../config/db.js');

const ConductorVehiculoModel = {
    async assign({ id_conductor, id_vehiculo, permiso_desde = null, permiso_hasta = null, invitado = 1, creado_por = null }) {
        const conn = await pool.getConnection();
        try {
            await conn.query(
                `INSERT INTO conductor_vehiculo
                 (id_conductor, id_vehiculo, permiso_desde, permiso_hasta, invitado, creado_por)
                 VALUES (?,?,?,?,?,?)`,
                [id_conductor, id_vehiculo, permiso_desde, permiso_hasta, invitado, creado_por]
            );
            return { id_conductor, id_vehiculo, permiso_desde, permiso_hasta, invitado, creado_por };
        } finally { conn.release(); }
    },

    async findByConductor(id_conductor) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM conductor_vehiculo WHERE id_conductor = ?`,
                [id_conductor]
            );
            return rows;
        } finally { conn.release(); }
    },

    async unassign(id_conductor, id_vehiculo) {
        const conn = await pool.getConnection();
        try {
            await conn.query(
                `DELETE FROM conductor_vehiculo WHERE id_conductor = ? AND id_vehiculo = ?`,
                [id_conductor, id_vehiculo]
            );
            return true;
        } finally { conn.release(); }
    }
};


module.exports = { ConductorVehiculoModel }