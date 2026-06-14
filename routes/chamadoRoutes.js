const express = require('express');
const router = express.Router();

const chamadoController = require('../controllers/chamadoController');

router.get('/', chamadoController.listar);

router.get('/novo', chamadoController.formularioCriar);

module.exports = router;