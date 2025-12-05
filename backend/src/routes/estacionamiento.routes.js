const { Router } = require('express'); 
const { EstacionamientoController } = require('../controllers/estacionamiento.controller.js');

const { requireRole, RolesEnum } = require('../common/middlewares/role.middleware.js')
const validate = require('../common/middlewares/validate.js')

const { createEstacionamientoDTO, updateEstacionamientoDTO } = require('../common/utils/validator/complementos/estacionamiento.validator.js');


const router = Router();
router.get('/', 
    requireRole([
        RolesEnum.CONDUCTOR,
        RolesEnum.PORTERO,
        RolesEnum.MODERADOR
    ]),
    EstacionamientoController.list);

router.get('/:id',
    requireRole([
        RolesEnum.CONDUCTOR,
        RolesEnum.PORTERO,
        RolesEnum.MODERADOR
    ]),
    EstacionamientoController.getOne);

router.post('/',
    createEstacionamientoDTO,
    validate,
    requireRole([
        RolesEnum.MODERADOR
    ]), 
    EstacionamientoController.create);

router.patch('/:id',
    updateEstacionamientoDTO,
    validate,
    requireRole([
        RolesEnum.MODERADOR
    ]), 
    EstacionamientoController.update);

router.delete('/:id', 
    requireRole([
        RolesEnum.MODERADOR
    ]), 
    EstacionamientoController.delete);

module.exports = router;