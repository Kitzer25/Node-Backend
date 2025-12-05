const { pool } = require('../../config/db.js');

const VEHICULO_FIELDS = [
    "placa", "tipo_vehiculo", "marca", "modelo", "color",
    "nro_puertas", "observaciones"
];

const VehiculosModel = {

    async create(data) {
        const conn = await pool.getConnection();
        try {
            const fields = [
                "id_propietario", ...VEHICULO_FIELDS
            ];

            const values = fields.map(f => data[f] ?? null);

            const [res] = await conn.query(
                `INSERT INTO vehiculos (${fields.join(', ')})
                 VALUES (${fields.map(() => '?').join(', ')})`,
                values
            );

            return this.findById(res.insertId);
        } finally { conn.release(); }
    },


    async findById(id_vehiculo) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT * FROM vehiculos WHERE id_vehiculo = ?`,
                [id_vehiculo]
            );

            return rows[0] || null;
        } finally { conn.release(); }
    },

    
    async findWithOwner(id_vehiculo) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `
                SELECT v.*,
                       c.dni AS propietario_dni, 
                       c.nombre AS propietario_nombre,
                       c.apellido AS propietario_apellido,
                       c.sexo AS propietario_sexo
                FROM vehiculos v
                INNER JOIN conductores c ON c.id_conductor = v.id_propietario
                WHERE v.id_vehiculo = ?
                `,
                [id_vehiculo]
            );

            return rows[0] || null;
        } finally { conn.release(); }
    },


    async findByPlaca(placa) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(`
                SELECT *
                FROM vehiculos
                WHERE placa = ?
            `, [placa]);

            return rows[0] || null;
        } finally {
            conn.release();
        }
    },


    async findAllWithOwners() {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(`
                SELECT v.*,
                    c.nombre AS propietario_nombre,
                    c.apellido AS propietario_apellido,
                    c.sexo AS propietario_sexo
                FROM vehiculos v
                INNER JOIN conductores c ON c.id_conductor = v.id_propietario
                ORDER BY v.fecha_creacion DESC
            `);
            return rows;
        } finally { conn.release(); }
    },

    // -------------------------------------------------------
    // Listar vehículos por conductor
    // -------------------------------------------------------
    async findByConductor(id_conductor) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `
                SELECT v.*, 
                       c.nombre AS propietario_nombre,
                       c.apellido AS propietario_apellido
                FROM vehiculos v
                INNER JOIN conductores c ON c.id_conductor = v.id_propietario
                WHERE v.id_propietario = ?
                ORDER BY v.fecha_creacion DESC
                `,
                [id_conductor]
            );

            return rows;
        } finally { conn.release(); }
    },

    async countByConductor(id_conductor) {
        const conn = await pool.getConnection();
        try {
            const [rows] = await conn.query(
                `SELECT COUNT(*) AS cnt FROM vehiculos WHERE id_propietario = ?`,
                [id_conductor]
            );
            return rows[0].cnt;
        } finally { conn.release(); }
    },

    // -------------------------------------------------------
    // Update seguro
    // -------------------------------------------------------
    async update(id_vehiculo, data = {}) {
        const keys = Object.keys(data).filter(k => VEHICULO_FIELDS.includes(k));

        if (keys.length === 0) return this.findById(id_vehiculo);

        const set = keys.map(k => `${k} = ?`).join(', ');
        const values = keys.map(k => data[k]);

        const conn = await pool.getConnection();
        try {
            await conn.query(
                `UPDATE vehiculos SET ${set} WHERE id_vehiculo = ?`,
                [...values, id_vehiculo]
            );
            return this.findById(id_vehiculo);
        } finally { conn.release(); }
    },

    // -------------------------------------------------------
    // Eliminación
    // -------------------------------------------------------
    async delete(id_vehiculo) {
        const conn = await pool.getConnection();
        try {
            const [res] = await conn.query(
                `DELETE FROM vehiculos WHERE id_vehiculo = ?`,
                [id_vehiculo]
            );
            return res.affectedRows > 0;
        } finally { conn.release(); }
    },

    async deleteByPropietario(id_conductor) {
        const conn = await pool.getConnection();
        try {
            await conn.query(
                "DELETE FROM vehiculos WHERE id_propietario = ?",
                [id_conductor]
            );
        } finally {
            conn.release();
        }
    }

};

module.exports = { VehiculosModel };
