const express = require('express');
const router = express.Router();


router.get('/', (req, res) => {
    res.send('Em breve: Aqui será exibida a tabela com todos os chamados do banco.');
});

router.get('/novo', (req, res) => {
    res.send('Em breve: Aqui será exibido o formulário HTML para cadastrar um novo chamado.');
});

module.exports = router;