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
                console.error("Erro ao carregar funcionários:", err.message);
                return res.status(500).send("Erro interno ao carregar o formulário.");
            }
            res.render('create', { funcionarios: funcionarios });
        });
    },
    salvar: (req, res) => {
        const { titulo, descricao, prioridade, responsavel_id } = req.body;
        const query = `
            INSERT INTO chamados (titulo, descricao, prioridade, responsavel_id) 
            VALUES (?, ?, ?, ?)
        `;
        db.run(query, [titulo, descricao, prioridade, responsavel_id], function(err) {
            if (err) {
                console.error("Erro ao inserir chamado no banco:", err.message);
                return res.status(500).send("Erro ao salvar o chamado no banco de dados.");
            }
            console.log(`✅ Chamado #${this.lastID} criado com sucesso!`);
            res.redirect('/chamados');
        });
    }
};



module.exports = chamadoController;