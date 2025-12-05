const { body } = require("express-validator");

registerPorteroDTO = [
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
    
    body("dni")
        .trim()
        .matches(/^[0-9]{8}$/).withMessage("DNI inválido (8 dígitos)."),

    body("nombre")
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El nombre es demasiado corto."),

    body("apellido")
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El nombre es demasiado corto."),

    body("turno").optional().trim(),
    body("sexo").isIn(["Masculino", "Femenino"])
];

module.exports = registerPorteroDTO;