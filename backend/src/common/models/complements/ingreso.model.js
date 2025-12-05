const { pool } = require('../../../config/db.js');


const IngresosModel = {

    async create({ id_conductor = null, metodo_acceso, id_vehiculo = null, id_estacionamiento = null, id_auth = null, observaciones = null }) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                `INSERT INTO ingresos (id_conductor, metodo_acceso, id_vehiculo, id_estacionamiento, id_auth, observaciones)
                 VALUES (?,?,?,?,?,?)`,
                [id_conductor, metodo_acceso, id_vehiculo, id_estacionamiento, id_auth, observaciones]
            );
            return { id_ingreso: res.insertId };
        } finally { conn.release(); }
    },

    async findById(id_ingreso) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM ingresos WHERE id_ingreso = ?`,
                [id_ingreso]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },

    async close(id_ingreso) {
        const conn = await pool.getConnection();
        try {
            await conn.query(
                `UPDATE ingresos SET estado = 'cerrado' WHERE id_ingreso = ?`,
                [id_ingreso]
            );
            return true;
        } finally { conn.release(); }
    }
};

module.exports = { IngresosModel }