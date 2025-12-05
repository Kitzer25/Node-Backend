const { body } = require("express-validator");

updateConductorDTO = [
    body("correo")
        .optional()
        .isEmail()
        .normalizeEmail()
        .withMessage("El correo ingresado no es válido.")
        .normalizeEmail(),

    body("password")
        .optional()
        .isLength({ min: 8, max: 100 }).withMessage('La clave debe de ser de al menos 8 caracteres')
        .matches(/[a-z]/).withMessage('La clave debe contener al menos 1 minuscula')
        .matches(/[A-Z]/).withMessage('La clave debe contener al menos 1 mayuscula')
        .matches(/[0-9]/).withMessage('La clave debe contener al menos 1 numero')
        .matches(/[^a-zA-Z0-9]/).withMessage('La clave debe contener al menos 1 caracter especial'),

    body("dni")
        .optional()
        .matches(/^[0-9]{8}$/),

    body("nombre")
        .optional()
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El nombre es demasiado corto."),

    body("apellido")
        .optional()
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El apellido es demasiado corto."),

    body("sexo")
        .optional()
        .isIn(["Masculino", "Femenino", "Otro"])
        .withMessage("Sexo permitido: Masculino, Femenino, Otro."),

];

updatePorteroDTO = [
        body("correo")
        .optional()
        .isEmail()
        .normalizeEmail()
        .withMessage("El correo ingresado no es válido.")
        .normalizeEmail(),

    body("password")
        .optional()
        .isLength({ min: 8, max: 100 }).withMessage('La clave debe de ser de al menos 8 caracteres')
        .matches(/[a-z]/).withMessage('La clave debe contener al menos 1 minuscula')
        .matches(/[A-Z]/).withMessage('La clave debe contener al menos 1 mayuscula')
        .matches(/[0-9]/).withMessage('La clave debe contener al menos 1 numero')
        .matches(/[^a-zA-Z0-9]/).withMessage('La clave debe contener al menos 1 caracter especial'),

    body("dni")
        .optional()
        .matches(/^[0-9]{8}$/),

    body("nombre")
        .optional()
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El nombre es demasiado corto."),

    body("apellido")
        .optional()
        .isString()
        .matches(/^[A-Za-z\s]+$/)
        .escape()
        .isLength({ min: 2 })
        .withMessage("El apellido es demasiado corto."),

    body("sexo")
        .optional()
        .isIn(["Masculino", "Femenino", "Otro"])
        .withMessage("Sexo permitido: Masculino, Femenino, Otro."),

    body("turno")
        .optional()
        .trim()
        .isString()
        .matches(/^[A-Za-z\s]+$/)

];

updateModeradorDTO = [
    body('nombre')
        .optional()
        .notEmpty()
        .matches(/^[A-Za-z\s]+$/)
        .withMessage('Nombre cannot be empty'),

    body('apellido')
        .optional()
        .notEmpty()
        .matches(/^[A-Za-z\s]+$/),

    body("correo")
        .optional()
        .isEmail()
        .normalizeEmail()
        .withMessage("El correo ingresado no es válido.")
        .normalizeEmail(),

    body('password_hash')
        .optional()
        .isLength({ min: 8, max: 100 }).withMessage('La clave debe de ser de al menos 8 caracteres')
        .matches(/[a-z]/).withMessage('La clave debe contener al menos 1 minuscula')
        .matches(/[A-Z]/).withMessage('La clave debe contener al menos 1 mayuscula')
        .matches(/[0-9]/).withMessage('La clave debe contener al menos 1 numero')
        .matches(/[^a-zA-Z0-9]/).withMessage('La clave debe contener al menos 1 caracter especial'),

];

module.exports = {
    updateConductorDTO,
    updatePorteroDTO,
    updateModeradorDTO
};