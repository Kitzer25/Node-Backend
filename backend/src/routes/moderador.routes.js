const { Router } = require('express');
const { ModeradorController } = require('../controllers/moderador.controller.js')

const { requireRole, RolesEnum } = require('../common/middlewares/role.middleware.js');
const validate = require('../common/middlewares/validate.js')

const { updateModeradorDTO } = require('../common/utils/validator/entidades/usuario.validator.js');


const router = Router();

router.get('/me',
    requireRole([
        RolesEnum.MODERADOR
    ]),
    ModeradorController.me);

router.patch('/me',
    updateModeradorDTO,
    validate,
    requireRole([
        RolesEnum.MODERADOR
    ]),
    ModeradorController.updateMe);

router.delete('/me', 
    requireRole([
        RolesEnum.MODERADOR
    ]),
    ModeradorController.deleteMe);

    
module.exports = router;