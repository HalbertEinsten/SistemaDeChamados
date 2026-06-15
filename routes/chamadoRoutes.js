const express = require('express');
const router = express.Router();
const chamadoController = require('../controllers/chamadoController');

router.get('/', chamadoController.listar);
router.get('/novo', chamadoController.formularioCriar);

router.post('/novo', chamadoController.salvar);
router.get('/:id', chamadoController.detalhes);
router.post('/:id/excluir', chamadoController.deletar);

module.exports = router;