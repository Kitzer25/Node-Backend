const { Router } = require('express');
const { AuthController } = require('../controllers/auth.controller.js');

const registerDTO = require('../common/utils/validator/auth/authRegister.dto.js');
const loginDTO = require('../common/utils/validator/auth/authLogin.dto.js');

const registerModeradorDTO = require('../common/utils/validator/auth/entidades/moderadorRegister.validator.js');
const registerPorteroDTO = require('../common/utils/validator/auth/entidades/porteroRegister.validator.js');


const validate = require('../common/middlewares/validate.js')


const router = Router();
router.post('/register', registerDTO, validate,AuthController.register);
router.post('/login', loginDTO, validate, AuthController.login);

router.post('/register/portero', registerPorteroDTO, validate, AuthController.registerPortero)
router.post('/login/portero', loginDTO, validate, AuthController.loginPortero);

router.post('/register/moderador', registerModeradorDTO, validate, AuthController.registerModerador);
router.post('/login/moderador', loginDTO, validate, AuthController.loginModerador);

module.exports = router;