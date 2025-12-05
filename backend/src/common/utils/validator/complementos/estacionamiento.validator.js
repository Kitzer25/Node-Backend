const { body, param } = require("express-validator");

const nameRegex = /^[A-Za-z0-9 áéíóúÁÉÍÓÚñÑ_-]{3,50}$/;

const createEstacionamientoDTO = [
    body("nombre")
        .exists().withMessage("nombre es requerido")
        .isString()
        .matches(nameRegex).withMessage("nombre inválido"),

    body("capacidad_auto")
        .optional()
        .isInt({ min: 0 }).withMessage("capacidad_auto debe ser >= 0"),

    body("capacidad_moto")
        .optional()
        .isInt({ min: 0 }).withMessage("capacidad_moto debe ser >= 0"),

    body("capacidad_bici")
        .optional()
        .isInt({ min: 0 }).withMessage("capacidad_bici debe ser >= 0"),

    body("estado")
        .optional()
        .isIn(["Disponible", "Cerrado"])
        .withMessage("estado no válido")
];

const updateEstacionamientoDTO = [
    body("nombre")
        .optional()
        .matches(nameRegex).withMessage("nombre inválido"),

    body("capacidad_auto")
        .optional()
        .isInt({ min: 0 }),

    body("capacidad_moto")
        .optional()
        .isInt({ min: 0 }),

    body("capacidad_bici")
        .optional()
        .isInt({ min: 0 }),

    body("estado")
        .optional()
        .isIn(["Disponible", "Cerrado"])
];


module.exports = {
    createEstacionamientoDTO,
    updateEstacionamientoDTO
};
