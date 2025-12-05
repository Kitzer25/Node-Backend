const { pool } = require('../../../config/db.js');

const AutorizacionModel = {

    async create({ estado = 'Autorizado', id_portero = null, comentario = null }) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                `INSERT INTO autorizacion (estado, id_portero, comentario)
                 VALUES (?,?,?)`,
                [estado, id_portero, comentario]
            );
            return { id_auth: res.insertId, estado, id_portero, comentario };
        } finally { conn.release(); }
    },

    async findById(id_auth) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM autorizacion WHERE id_auth = ?`,
                [id_auth]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },

    
    async findByCorreo(correo) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM credenciales WHERE correo = ?`,
                [correo]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },


    async findAll() {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(`SELECT * FROM autorizacion`);
            return rows;
        } finally { conn.release(); }
    },

    
    async update(id_auth, fields) {
        const conn = await pool.getConnection();
        try {
            const updates = [];
            const values = [];

            for (const key in fields) {
                updates.push(`${key} = ?`);
                values.push(fields[key]);
            }
            values.push(id_auth);

            await conn.query(
                `UPDATE autorizacion SET ${updates.join(', ')} WHERE id_auth = ?`,
                values
            );
            return this.findById(id_auth);
        } finally { conn.release(); }
    },

    
    async delete(id_auth) {
        const conn = await pool.getConnection();
        try {
            await conn.query(`DELETE FROM autorizacion WHERE id_auth = ?`, [id_auth]);
            return true;
        } finally { conn.release(); }
    }
};

module.exports = AutorizacionModel;