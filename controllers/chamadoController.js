const db = require('../models/database');

const chamadoController = {
    listar: (req, res) => {
        res.send('[Controller] exibir chamados aqui!');
    },
    formularioCriar: (req, res) => {
        db.all("SELECT * FROM responsaveis", [], (err, funcionarios) => {
            if (err) {
                return res.status(500).send("Erro ao carregar os funcionários do banco.");
            }
            console.log("Funcionários carregados para o formulário:", funcionarios);
            res.send('[Controller] exibir o formulário de cadastro com a lista de funcionários');
        });
    }
};

module.exports = chamadoController;