const { Router } = require('express'); 
const { RegistroController } = require('../../controllers/complements/registro.controller.js');

const { requireRole, RolesEnum } = require('../../common/middlewares/role.middleware.js')

const router = Router();

router.post('/',
    requireRole([
        RolesEnum.PORTERO
    ]),
    RegistroController.create);

router.get('/',
    requireRole([
        RolesEnum.MODERADOR,
        RolesEnum.PORTERO
    ]),
    RegistroController.list);

router.get('/myRegisters',
    requireRole([
        RolesEnum.PORTERO
    ]),
    RegistroController.getMyReg);

router.get('/:id',
    requireRole([
        RolesEnum.MODERADOR,
        RolesEnum.PORTERO
    ]),
    RegistroController.getById);

module.exports = router;