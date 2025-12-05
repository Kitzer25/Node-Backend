const { Router } = require('express'); 
const { PorteroController } = require('../controllers/portero.controller.js');

const { requireRole, RolesEnum } = require('../common/middlewares/role.middleware.js');

const router = Router();

router.get('/me', 
    requireRole([
        RolesEnum.PORTERO
    ]),
    PorteroController.me);

router.get('/', 
    requireRole([
        RolesEnum.MODERADOR
    ]),
    PorteroController.getAll);

router.get('/:id',
    requireRole([
        RolesEnum.MODERADOR
    ]),
    PorteroController.getById);

router.post('/', 
    requireRole([
        RolesEnum.MODERADOR
    ]),
    PorteroController.create);

router.patch('/:id',
    requireRole([
        RolesEnum.MODERADOR
    ]),
    PorteroController.update);

router.delete('/:id',
    requireRole([
        RolesEnum.MODERADOR
    ]),
    PorteroController.delete);


module.exports = router;