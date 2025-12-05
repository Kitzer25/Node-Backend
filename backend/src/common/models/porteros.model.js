const { pool } = require('../../config/db.js');


const PorterosModel = {

    async create({ id_moderador = null, dni, nombre, apellido = null, turno = null, estado = 'activo', id_credencial = null, sexo = 'Masculino' }) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                `INSERT INTO porteros
                 (id_moderador, dni, nombre, apellido, turno, estado, id_credencial, sexo)
                 VALUES (?,?,?,?,?,?,?,?)`,
                [id_moderador, dni, nombre, apellido, turno, estado, id_credencial, sexo]
            );
            return { id_portero: res.insertId, nombre, apellido };
        } finally { conn.release(); }
    },

    async findByDni(dni){
        const conn = await pool.getConnection();
        try{
            const [rows] = await conn.query(
                `SELECT * FROM porteros WHERE dni = ?`,
                [dni]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },


    async findById(id_portero) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM porteros WHERE id_portero = ?`,
                [id_portero]
            );
            return rows[0] || null;
        } finally { conn.release(); }
    },


    async getAll() {
        const conn = await pool.getConnection();
        try {
        const [rows] = await conn.query(`SELECT * FROM porteros ORDER BY fecha_creacion DESC`);
        return rows;
        } finally { conn.release(); }
    },


    async update(id_portero, fields = {}) {
        const keys = Object.keys(fields);
        if (keys.length === 0) return this.getById(id_portero);

        const set = keys.map(k => `\`${k}\` = ?`).join(', ');
        const values = keys.map(k => fields[k]);
        values.push(id_portero);

        const conn = await pool.getConnection();
        try {
            await conn.query(`UPDATE porteros SET ${set} WHERE id_portero = ?`, values);
            return this.getById(id_portero);
        } finally { conn.release(); }
    },


    async delete(id_portero) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(`DELETE FROM porteros WHERE id_portero = ?`, [id_portero]);
            return res.affectedRows > 0;
        } finally { conn.release(); }
    },

    async getByCredencial(id_credencial) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(`SELECT * FROM porteros WHERE id_credencial = ?`, [id_credencial]);
            return rows[0] || null;
        } finally { conn.release(); }
    }
};

module.exports = { PorterosModel }
