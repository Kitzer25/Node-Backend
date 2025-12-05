const { AuthService } = require('../services/auth.service.js');

const authLoginResponseDto = require('../dtos/auth/authLoginResponse.dto.js');
const authRegisterResponseDTO = require('../dtos/auth/authRegisterResponse.dto.js')


const AuthController = {
    async register(req, res, next) {
        try {
            const result = await AuthService.register(req.body);
            res.status(201).json({message: 'Conductor registrado', result});
        } catch (err) { next(err); }
    },

    async login(req, res, next) {
        try {
            const result = await AuthService.login(req.body);

            return res.status(200).json({result})

        } catch (err) { 
            const status = err.status || 500;
            const message = err.message || 'Error interno del servidor';
            return res.status(status).json({ error: message });
        }
    },


     async registerPortero(req, res, next) {
        try {
            const result = await AuthService.registerPortero(req.body);
            
            res.status(201).json({message: 'Portero registrado', result});

        } catch (err) { 
            throw err;
        }
    },

    async loginPortero(req, res, next) {
        try {
            const result = await AuthService.loginPortero(req.body);

            res.status(201).json({result});

        } catch (err) { throw err; }
    },

    async registerModerador(req, res, next) {
        try {
            const result = await AuthService.registerModerador(req.body);

            res.status(201).json({message: 'Moderador registrado', result});

        } catch (err) { throw err; }
    },

    async loginModerador(req, res, next) {
        try {
            const result = await AuthService.loginModerador(req.body);

            res.status(201).json({result});

        } catch (err) { throw err; }
    }
};

module.exports = { AuthController };