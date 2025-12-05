const { body } = require("express-validator");

registerModeradorDTO = [
    body("correo")
        .trim()
        .isEmail()
        .normalizeEmail(),

    body("password")
        .isLength({ min: 8, max: 100 }).withMessage('La clave debe de ser de al menos 8 caracteres')
        .matches(/[a-z]/).withMessage('La clave debe contener al menos 1 minuscula')
        .matches(/[A-Z]/).withMessage('La clave debe contener al menos 1 mayuscula')
        .matches(/[0-9]/).withMessage('La clave debe contener al menos 1 numero')
        .matches(/[^a-zA-Z0-9]/).withMessage('La clave debe contener al menos 1 caracter especial'),

    body("nombre")
        .trim()
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El nombre es demasiado corto."),

    body("apellido")
        .optional()
        .trim()
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El nombre es demasiado corto."),
];

module.exports = registerModeradorDTO;