const { CredencialesModel } = require('../common/models/credenciales.model.js');
const { ConductoresModel } = require('../common/models/conductores.model.js');
const { PorterosModel } = require('../common/models/porteros.model.js');
const { ModeradoresModel } = require('../common/models/moderadores.model.js')

const authLoginResponseDto = require('../dtos/auth/authLoginResponse.dto.js');
const authRegisterResponseDTO = require('../dtos/auth/authRegisterResponse.dto.js')

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const dotenv = require('dotenv');
dotenv.config();

const AuthService = {
    
    async register({ correo, password, dni, nombre, apellido, sexo }) {
        const existingCorreo = await CredencialesModel.findByEmail(correo);
        const existingDni = await ConductoresModel.findByDni(dni);
        if (existingCorreo || existingDni) throw { 
            status: 400, message: 'Correo o DNI ya registrado(s)'
        };

        const password_hash = password ? await bcrypt.hash(password, 10) : null;
        
        const cred = await CredencialesModel.create({ 
            correo,
            password_hash 
        });

        const conductor = await ConductoresModel.create({ 
            dni,
            nombre,
            apellido,
            sexo,
            id_credencial: cred.id_credencial });
        
        return authRegisterResponseDTO(cred, conductor);
    },


    async login({ correo, password }) {
        const cred = await CredencialesModel.findByEmail(correo);
        if (!cred || cred.rol !== "conductor")
                throw { status: 401, message: "Conductor no encontrado" };

        if (!cred.password_hash)
            throw { status: 401, message: "Esta cuenta no tiene un metodo de verificacion" };

        const match = await bcrypt.compare(password, cred.password_hash);
        if (!match) throw { status: 401, message: "Invalid password" };

        const conductor = await ConductoresModel.findByCredencial(cred.id_credencial);

        const user = {
            id_conductor: conductor.id_conductor, 
            correo: cred.correo,
            rol: cred.rol
        };

        const token = jwt.sign(
            user,
            process.env.SECRET_JWT,
            { expiresIn: "1h" }
        );
        
        return authLoginResponseDto(user, token);
    },


    async registerPortero({ correo, password, dni, nombre, apellido, turno, sexo }) {

        const existingCorreo = await CredencialesModel.findByEmail(correo);
        const existingDni = await PorterosModel.findByDni(dni);

        if (existingCorreo || existingDni) throw {
            status: 400,
            message: "Email or DNI already registered"
        };

        const password_hash = password ? await bcrypt.hash(password, 10) : null;

        const cred = await CredencialesModel.create({
            correo,
            password_hash,
            rol: "portero"
        });

        const portero = await PorterosModel.create({
            dni,
            nombre,
            apellido,
            turno,
            sexo,
            id_credencial: cred.id_credencial
        });

        return authRegisterResponseDTO(cred, portero);
    },


    async loginPortero({ correo, password }) {
        try{
            const cred = await CredencialesModel.findByEmailPortero(correo);
            if (!cred || cred.rol !== "portero")
                throw { status: 401, message: "Portero not found" };

            if (!cred.password_hash)
                throw { status: 401, message: "This account does not have password auth" };

            const match = await bcrypt.compare(password, cred.password_hash);
            if (!match) throw { status: 401, message: "Invalid password" };

            const doormen = {
                id_portero: cred.id_portero,
                correo: cred.correo,
                rol: cred.rol
            } 

            const token = jwt.sign(
                doormen,
                process.env.SECRET_JWT,
                { expiresIn: "1h" }
            );

            console.log(`Usuario: ${JSON.stringify(doormen)} y Token: ${token}`);

            return authLoginResponseDto(cred, token);
        
        } catch (err){
            throw err;
        }
    },



    async registerModerador({ correo, password, nombre, apellido }) {

        const existingCorreo = await CredencialesModel.findByEmail(correo);
        if (existingCorreo) throw {
            status: 400,
            message: "Email already registered"
        };

        const password_hash = password ? await bcrypt.hash(password, 10) : null;

        const cred = await CredencialesModel.create({
            correo,
            password_hash,
            rol: "moderador"
        });

        const moderador = await ModeradoresModel.create({
            nombre,
            apellido,
            id_credencial: cred.id_credencial
        });

        return authRegisterResponseDTO(cred, moderador);
    },


    async loginModerador({ correo, password }) {
        try{
            const cred = await CredencialesModel.findByEmailModerador(correo);

            if (!cred || cred.rol !== "moderador")
                throw { status: 401, message: "Moderator not found" };

            if (!cred.password_hash)
                throw { status: 401, message: "This account does not have password auth" };

            const match = await bcrypt.compare(password, cred.password_hash);
            if (!match) throw { status: 401, message: "Invalid password" };

            const moderator = {
                id_moderador: cred.id_moderador,
                correo: cred.correo,
                rol: cred.rol
            }

            const token = jwt.sign(
                moderator,  
                process.env.SECRET_JWT,
                { expiresIn: "1h" }
            );

            console.log(`Usuario: ${JSON.stringify(moderator)} y Token: ${token}`);

            return authLoginResponseDto(moderator, token);
        
        } catch (err){
            throw err;
        }
    }
}

module.exports = { AuthService };