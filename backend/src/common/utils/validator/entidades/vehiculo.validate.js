const { body } = require("express-validator");


createVehiculoDTO = [
    body("placa")
        .notEmpty().withMessage("La placa es obligatoria.")
        .custom((value, { req }) => {
            const tipo = req.body.tipo_vehiculo;

            if (!tipo) throw new Error("tipo_vehiculo es obligatorio");

            const auto = /^[A-Z]{3}-[0-9]{3}$/;
            const moto = /^[A-Z]{3}-[0-9]{4}$/;

            if (tipo === "Automovil" && !auto.test(value))
                throw new Error("Formato esperado: AAA-123");

            if (tipo === "Motocicleta" && !moto.test(value))
                throw new Error("Formato esperado: AAA-1234");

            return true;
        }),

    body("tipo_vehiculo")
        .notEmpty()
        .isIn(["Automovil", "Motocicleta", "Bicicleta"])
        .withMessage("tipo_vehiculo inválido"),

    body("marca").optional().isString(),
    body("modelo").optional().isString(),
    body("color").optional().isString(),

    body("nro_puertas")
        .optional()
        .custom((value, { req }) => {
            if (req.body.tipo_vehiculo !== "Automovil" && value != null)
                throw new Error("Solo los automóviles pueden tener nro_puertas");

            if (value && ![2, 4].includes(parseInt(value)))
                throw new Error("nro_puertas permitido: 2 o 4");

            return true;
        }),

    body("observaciones").optional().isString()
],


updateVehiculoDTO = [
    body("tipo_vehiculo")
        .optional()
        .isString().withMessage("tipo_vehiculo debe ser string")
        .isIn(["Automovil", "Motocicleta", "Bicicleta"])
        .withMessage("tipo_vehiculo no válido"),

     body("placa")
        .optional()
        .custom((value, { req }) => {
            const tipo = req.body.tipo_vehiculo;

            console.log("Tipo vehiculo:", tipo);

            if (!tipo)
                throw new Error("Debes enviar tipo_vehiculo para validar la placa.");

            const auto = /^[A-Z]{3}-[0-9]{3}$/;
            const moto = /^[A-Z]{3}-[0-9]{4}$/;

            if (tipo === "Automovil" && !auto.test(value))
                throw new Error("Formato Automovil: AAA-123");

            if (tipo === "Motocicleta" && !moto.test(value))
                throw new Error("Formato Motocicleta: AAA-1234");

            if (tipo === "Bicicleta")
                throw new Error("Las bicicletas no usan placa obligatoria.");

            return true;
        }),

    body("marca")
        .optional()
        .isString()
        .withMessage("La marca debe ser texto."),

    body("modelo")
        .optional()
        .isString()
        .withMessage("El modelo debe ser texto."),

    body("color")
        .optional()
        .isString()
        .withMessage("El color debe ser texto."),

    body("nro_puertas")
    .optional()
    .custom((value, { req }) => {
        const tipo = req.body.tipo_vehiculo;

        if (tipo) {
            if (tipo !== "Automovil") {
                throw new Error("Solo Automovil puede tener nro_puertas");
            }
        }

        if (value != null) {
            const puertas = parseInt(value);
            if (![2, 4].includes(puertas)) {
                throw new Error("nro_puertas permitido: 2 o 4");
            }
        }

        return true;
    }),

    body("observaciones")
        .optional()
        .isString()
]

module.exports = {
    createVehiculoDTO,
    updateVehiculoDTO
}