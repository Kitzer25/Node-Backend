// enum de roles válidos
const RolesEnum = Object.freeze({
    PORTERO: "portero",
    MODERADOR: "moderador",
    CONDUCTOR: "conductor",
    ADMIN: "admin"
});

function requireRole(allowedRoles = []) {

    const invalidRoles = allowedRoles.filter(r => !Object.values(RolesEnum).includes(r));
    if (invalidRoles.length > 0) {
        throw new Error(
            `Roles inválidos en requireRole: ${invalidRoles.join(", ")}. ` +
            `Roles permitidos: ${Object.values(RolesEnum).join(", ")}`
        );
    }

    return (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({
                    message: "No autorizado. Usuario no autenticado."
                });
            }

            const userRole = req.user.rol;

            if (!Object.values(RolesEnum).includes(userRole)) {
                return res.status(403).json({
                    message: `Rol no permitido en el sistema: ${userRole}`
                });
            }

            if (!allowedRoles.includes(userRole)) {
                return res.status(403).json({
                    message: "No tienes permisos para acceder a este recurso."
                });
            }

            next();
        } catch (error) {
            console.error("Error en requireRole:", error);
            return res.status(500).json({
                message: "Error interno en la autorización."
            });
        }
    };
}

module.exports = { requireRole, RolesEnum };
