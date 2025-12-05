function sanitizeRequest(req, res, next) {
    const sanitizeValue = (val) => {
        if (typeof val === "string") {
            // Trim
            val = val.trim();

            // Normalizar saltos / tabs
            val = val.replace(/\s+/g, " ");

            // Evitar inyección XSS básica
            val = val.replace(/[<>"'`]/g, "");

            // Evitar valores string que no sirven
            if (val === "undefined" || val === "null") return "";
        }
        return val;
    };

    const sanitizeObject = (obj) => {
        for (const key in obj) {
            if (typeof obj[key] === "object" && obj[key] !== null) {
                sanitizeObject(obj[key]); // Sanitiza recursivamente
            } else {
                obj[key] = sanitizeValue(obj[key]);
            }
        }
    };

    if (req.body) sanitizeObject(req.body);
    if (req.query) sanitizeObject(req.query);
    if (req.params) sanitizeObject(req.params);

    next();
};

module.exports = sanitizeRequest;