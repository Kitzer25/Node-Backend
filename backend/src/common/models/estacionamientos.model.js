const { pool } = require('../../config/db.js');

const allowedUpdateFields = [
    "nombre",
    "capacidad_auto",
    "capacidad_moto",
    "capacidad_bici",
    "estado",
    "ocupados_auto",
    "ocupados_moto",
    "ocupados_bici"
];


const ESTACIONAMIENTO_FIELDS = [
    "id_moderador",
    "nombre",
    "capacidad_auto",
    "capacidad_moto",
    "capacidad_bici",
    "estado",
    "ocupados_auto",
    "ocupados_moto",
    "ocupados_bici"
];

const EstacionamientosModel = {

    async create(data) {
        const conn = await pool.getConnection();
        try {

            const fields = ESTACIONAMIENTO_FIELDS;
            const values = fields.map(f => data[f] ?? null);

            const [res] = await conn.query(
                `INSERT INTO estacionamientos (${fields.join(', ')})
                 VALUES (${fields.map(() => '?').join(', ')})`,
                values
            );

            return this.findById(res.insertId);

        } finally {
            conn.release();
        }
    },

    async findById(id) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM estacionamientos WHERE id_estacionamiento = ?`,
                [id]
            );

            return rows[0] || null;

        } finally {
            conn.release();
        }
    },

    async getAll() {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM estacionamientos ORDER BY fecha_creacion DESC`
            );
            return rows;

        } finally {
            conn.release();
        }
    },

    async update(id, fields) {
        const conn = await pool.getConnection();
        try {
            const clean = {};
            Object.keys(fields).forEach(k => {
                if (allowedUpdateFields.includes(k))
                    clean[k] = fields[k];
            });

            if (Object.keys(clean).length === 0)
                return this.findById(id);

            const sql = `
                UPDATE estacionamientos
                SET ${Object.keys(clean).map(k => `${k} = ?`).join(', ')}
                WHERE id_estacionamiento = ?
            `;

            const values = [...Object.values(clean), id];

            await conn.query(sql, values);

            return this.findById(id);

        } finally {
            conn.release();
        }
    },

    async delete(id) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                "DELETE FROM estacionamientos WHERE id_estacionamiento = ?",
                [id]
            );

            return res.affectedRows > 0;

        } finally {
            conn.release();
        }
    }
};

module.exports = { EstacionamientosModel };
