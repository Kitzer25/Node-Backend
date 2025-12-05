const { Router } = require('express');
const { VehiculoController } = require('../controllers/vehiculo.controller.js'); 

const { requireRole, RolesEnum } = require('../common/middlewares/role.middleware.js');
const validate = require('../common/middlewares/validate.js')

const { createVehiculoDTO, updateVehiculoDTO } = require('../common/utils/validator/entidades/vehiculo.validate.js');

const router = Router();

//CONDUCTOR - MODERADOR 
router.post('/',
    createVehiculoDTO,
    validate,
    requireRole([
        RolesEnum.CONDUCTOR
    ]),
    VehiculoController.create);

router.get('/misvehiculos',
    requireRole([
        RolesEnum.CONDUCTOR,
        RolesEnum.MODERADOR
    ]),
    VehiculoController.list);

router.get('/',
    requireRole([
        RolesEnum.MODERADOR
    ]),
    VehiculoController.listAll
);

router.get('/:id',
    requireRole([
        RolesEnum.CONDUCTOR,
        RolesEnum.MODERADOR
    ]),
    VehiculoController.getOne);

router.patch('/:id',
    updateVehiculoDTO,
    validate,
    requireRole([
        RolesEnum.CONDUCTOR
    ]),
    VehiculoController.patch);

router.delete('/:id',
    requireRole([
        RolesEnum.CONDUCTOR
    ]),
    VehiculoController.remove);


module.exports = router;