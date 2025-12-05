const { pool } = require('../../config/db.js');


const CredencialesModel = {
    async create({ correo, password_hash, proveedor = 'Local', google_id = null, rol = 'conductor' }) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
            'INSERT INTO credenciales (correo, password_hash, proveedor, google_id, rol) VALUES (?,?,?,?,?)',
            [correo, password_hash, proveedor, google_id, rol]
            );
            return { id_credencial: res.insertId, correo, proveedor, google_id, rol };
        } finally {
            conn.release();
        }
    },


    async findById(id) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query('SELECT * FROM credenciales WHERE id_credencial = ?', [id]);
            return rows[0];
        } finally { conn.release(); }
    },


    async findByEmail(correo) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(`
                SELECT 
                    c.id_credencial,
                    c.correo,
                    c.password_hash,
                    c.rol,
                    u.id_conductor
                FROM credenciales c
                LEFT JOIN conductores u 
                    ON u.id_credencial = c.id_credencial
                WHERE c.correo = ?
            `, [correo]);

            return rows[0] || null;
        } finally {
            conn.release();
        }
    },

    async findByEmailPortero(correo) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(`
                SELECT 
                    c.id_credencial,
                    c.correo,
                    c.password_hash,
                    c.rol,
                    p.id_portero
                FROM credenciales c
                LEFT JOIN porteros p 
                    ON p.id_credencial = c.id_credencial
                WHERE c.correo = ?
            `, [correo]);

            return rows[0] || null;
        } finally {
            conn.release();
        }
    },

    async findByEmailModerador(correo) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(`
                SELECT 
                    c.id_credencial,
                    c.correo,
                    c.password_hash,
                    c.rol,
                    m.id_moderador
                FROM credenciales c
                LEFT JOIN moderadores m 
                    ON m.id_credencial = c.id_credencial
                WHERE c.correo = ?
            `, [correo]);

            return rows[0] || null;
        } finally {
            conn.release();
        }
    },


    async update(id, fields = {}) {
        const sets = [];
        const values = [];
        for (const k of Object.keys(fields)) {
            sets.push(`${k} = ?`);
            values.push(fields[k]);
        }
        if (sets.length === 0) return this.findById(id);
        values.push(id);
        const conn = await pool.getConnection();
        try {
            await conn.query(`UPDATE credenciales SET ${sets.join(', ')} WHERE id_credencial = ?`, values);
            return this.findById(id);
        } finally { conn.release(); }
    },


    async delete(id_credencial) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(`DELETE FROM credenciales WHERE id_credencial = ?`, [id_credencial]);
            return res.affectedRows > 0;
        } finally { conn.release(); }
  }
};

module.exports = { CredencialesModel };