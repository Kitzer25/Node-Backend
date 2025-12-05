const { pool } = require('../../config/db.js');

const ConductoresModel = {
    async create(data) {
        const conn = await pool.getConnection();
        try {
            const { dni, nombre, apellido, sexo, id_credencial = null } = data;

            const [res] = await conn.query(
                `INSERT INTO conductores (dni, nombre, apellido, sexo, id_credencial, registrado)
                 VALUES (?, ?, ?, ?, ?, true)`,
                [dni, nombre, apellido, sexo, id_credencial]
            );

            return { id_conductor: res.insertId, ...data };
        } finally { conn.release(); }
    },

    async findByCredencial(id_credencial) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM conductores WHERE id_credencial = ?`,
                [id_credencial]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },

    async findByDni(dni) { 
        const conn = await pool.getConnection(); 
        try { const [rows] = await conn.query(
            'SELECT * FROM conductores WHERE dni = ?',
             [dni] );
            return rows[0]; }
        finally { conn.release(); }},

    async findById(id) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM conductores WHERE id_conductor = ?`,
                [id]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },

    async getAll() {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT id_conductor, dni, nombre, apellido, sexo, fecha_creacion
                 FROM conductores ORDER BY fecha_creacion DESC`
            );
            return rows;
        } finally { conn.release(); }
    },

    async update(id_conductor, fields = {}) {
        const keys = Object.keys(fields);
        if (keys.length === 0) return this.findById(id_conductor);

        const set = keys.map(k => `${k} = ?`).join(', ');
        const values = [...Object.values(fields), id_conductor];

        const conn = await pool.getConnection();
        try {
            await conn.query(`UPDATE conductores SET ${set} WHERE id_conductor = ?`, values);
            return this.findById(id_conductor);
        } finally { conn.release(); }
    },

    async delete(id_conductor) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                `DELETE FROM conductores WHERE id_conductor = ?`,
                [id_conductor]
            );
            return res.affectedRows > 0;
        } finally { conn.release(); }
    },

    async getVehicles(id_conductor) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM vehiculos WHERE id_propietario = ?`,
                [id_conductor]
            );
            return rows;
        } finally { conn.release(); }
    }
};

module.exports = { ConductoresModel };
