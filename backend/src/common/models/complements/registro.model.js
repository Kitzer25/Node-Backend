const { pool } = require('../../../config/db.js');


const RegistroModel = {
    async create(id_portero, data) {
        const sql = `
            INSERT INTO registros (
                id_conductor, id_vehiculo,
                id_estacionamiento, id_portero, autorizacion,
                observaciones, tipo_registro
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const params = [
            data.id_conductor || null,
            data.id_vehiculo || null,
            data.id_estacionamiento || null,
            id_portero || null,
            data.autorizacion || 'Acceder',
            data.observaciones || null,
            data.tipo_registro || 'Entrada'
        ];

        const [result] = await pool.query(sql, params);
        return result.insertId;
    },

    async findAll() {
        const [rows] = await pool.query(`
            SELECT *
            FROM registros
            ORDER BY hora_ingreso DESC
        `);
        return rows;
    },

    async findById(id) {
        const [rows] = await pool.query(`
            SELECT *
            FROM registros
            WHERE id_ingreso = ?
        `, [id]);
        return rows[0];
    },

    async findByportero(id_portero) {
        const [rows] = await pool.query(`
            SELECT *
            FROM registros
            WHERE id_portero = ?
        `, [id_portero]);
        return rows;
    }
};

module.exports = { RegistroModel };
