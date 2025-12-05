const { Router } = require('express');
const { UserController } = require('../controllers/conductor.controller.js');

const { requireRole, RolesEnum } = require('../common/middlewares/role.middleware.js')
const validate = require('../common/middlewares/validate.js')

const { updateConductorDTO } = require('../common/utils/validator/entidades/usuario.validator.js');


const router = Router();

//CONDUCTOR
router.get('/me', 
    requireRole([
        RolesEnum.CONDUCTOR
    ]),
    UserController.me);

router.patch('/me',
    updateConductorDTO,
    validate,
    requireRole([
        RolesEnum.CONDUCTOR
    ]),
    UserController.patchMe);

router.delete('/me',
    requireRole([
        RolesEnum.CONDUCTOR
    ]), 
    UserController.deleteMe);


//MODERADOR
router.get('/', 
    requireRole([
        RolesEnum.MODERADOR
    ]), 
    UserController.getAll);

router.get('/:id', 
    requireRole([
        RolesEnum.CONDUCTOR
    ]),
    UserController.getById);

module.exports = router;