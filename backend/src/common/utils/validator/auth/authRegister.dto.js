const { body } = require("express-validator");

registerDTO = [
    body("correo")
        .trim()
        .isEmail().withMessage("Correo inválido.")
        .normalizeEmail(),

    body("password")
        .isLength({  min: 8, max: 100  }).withMessage('La clave debe de ser de al menos 8 caracteres')
        .matches(/[a-z]/).withMessage('La clave debe contener al menos 1 minuscula')
        .matches(/[A-Z]/).withMessage('La clave debe contener al menos 1 mayuscula')
        .matches(/[0-9]/).withMessage('La clave debe contener al menos 1 numero')
        .matches(/[^a-zA-Z0-9]/).withMessage('La clave debe contener al menos 1 caracter especial'),

    body("dni")
        .trim()
        .matches(/^[0-9]{8}$/).withMessage("DNI inválido (8 dígitos)."),

    body("nombre")
        .trim()
        .isLength({ min: 2 }).withMessage("Nombre demasiado corto."),

    body("apellido")
        .trim()
        .isLength({ min: 2 }).withMessage("Apellido demasiado corto."),

    body("sexo")
        .trim()
        .isIn(["Masculino", "Femenino"])
        .withMessage("Sexo inválido.")
];

module.exports = registerDTO;
