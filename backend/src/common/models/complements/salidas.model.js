const { pool } = require('../../../config/db.js');


const SalidasModel = {

    async create({ id_ingreso = null, id_conductor = null, id_vehiculo = null, metodo_salida, id_auth = null, observaciones = null }) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                `INSERT INTO salidas (id_ingreso, id_conductor, id_vehiculo, metodo_salida, id_auth, observaciones)
                 VALUES (?,?,?,?,?,?)`,
                [id_ingreso, id_conductor, id_vehiculo, metodo_salida, id_auth, observaciones]
            );
            return { id_salida: res.insertId };
        } finally { conn.release(); }
    },

    async findById(id_salida) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM salidas WHERE id_salida = ?`,
                [id_salida]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    }
};

module.exports = {  } 