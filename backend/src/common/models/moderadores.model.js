const { pool } = require('../../config/db.js');

const ModeradoresModel = {

    async create({ nombre, apellido = null, estado = 'activo', id_credencial = null }) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                `INSERT INTO moderadores (nombre, apellido, estado, id_credencial)
                 VALUES (?,?,?,?)`,
                [nombre, apellido, estado, id_credencial]
            );
            return { id_moderador: res.insertId, nombre };
        } finally { conn.release(); }
    },

    async findById(id_moderador) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM moderadores WHERE id_moderador = ?`,
                [id_moderador]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },

    async update(id_moderador, fields = {}) {
        const keys = Object.keys(fields);
        if (keys.length === 0) return this.findById(id_moderador);

        const set = keys.map(k => `${k} = ?`).join(', ');
        const values = [...Object.values(fields), id_moderador];

        const conn = await pool.getConnection();
        try {
            await conn.query(`UPDATE moderadores SET ${set}
                WHERE id_moderador = ?`, values);
            return this.findById(id_moderador);
        } finally { conn.release(); }
    },

    async delete(id_moderador) {
        const conn = await pool.getConnection();
        try{
            const [res] = await conn.query(
                `DELETE FROM moderadores WHERE id_moderador = ?`,
                [id_moderador]
            );
            return res.affectedRows > 0;
        }finally { conn.release() }
    }
};

module.exports = { ModeradoresModel }