const { body } = require("express-validator");

loginDTO = [
    body("correo")
        .trim()
        .isEmail()
        .withMessage("Correo inválido.")
        .normalizeEmail(),

    body("password")
        .isLength({ min: 8 })
        .withMessage("Contraseña inválida.")
];

module.exports = loginDTO;