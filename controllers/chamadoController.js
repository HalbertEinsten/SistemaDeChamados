const db = require('../models/database');

const chamadoController = {
   listar: (req, res) => {
    const query = `
            SELECT chamados.*, responsaveis.nome AS responsavel_nome 
            FROM chamados
            LEFT JOIN responsaveis ON chamados.responsavel_id = responsaveis.id
            ORDER BY chamados.id DESC
        `;
        db.all(query, [], (err, chamados) => {
            if (err) {
                console.error("Erro ao buscar chamados:", err.message);
                return res.status(500).send("Erro interno ao carregar o painel de chamados.");
            }
            res.render('index', { chamados: chamados });
        });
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