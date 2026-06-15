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
        const executarInsert = (idDoResponsavel) => {
            const queryInsert = `
                INSERT INTO chamados (titulo, descricao, prioridade, responsavel_id) 
                VALUES (?, ?, ?, ?)
            `;
            db.run(queryInsert, [titulo, descricao, prioridade, idDoResponsavel], function(err) {
                if (err) {
                    console.error("Erro ao salvar chamado:", err.message);
                    return res.status(500).send("Erro ao salvar o chamado no banco.");
                }
                console.log(`Chamado #${this.lastID} gravado com sucesso para o Técnico ID: ${idDoResponsavel}`);
                res.redirect('/chamados');
            });
        };
        if (responsavel_id && responsavel_id !== "") {
            console.log(`Atribuição Manual: Técnico ID ${responsavel_id} selecionado pelo usuário.`);
            executarInsert(responsavel_id);
        } else {
            console.log("🤖 Atribuição Automática ativada! Calculando carga de trabalho...");
            
            const queryAlgoritmo = `
                SELECT responsaveis.id, COUNT(chamados.id) AS total_tarefas
                FROM responsaveis
                LEFT JOIN chamados ON responsaveis.id = chamados.responsavel_id 
                   AND chamados.status IN ('Aberto', 'Em andamento')
                GROUP BY responsaveis.id
                ORDER BY total_tarefas ASC, responsaveis.nome ASC
            `;

            db.all(queryAlgoritmo, [], (err, tecnicos) => {
                if (err || tecnicos.length === 0) {
                    console.error("Erro no algoritmo:", err ? err.message : "Sem técnicos.");
                    return res.status(500).send("Erro ao calcular atribuição automática.");
                }
                const idAutomatico = tecnicos[0].id;
                console.log(`Algoritmo definiu o Técnico ID: ${idAutomatico} (Carga mais baixa).`);
                executarInsert(idAutomatico);
            });
        }
    },
};



module.exports = chamadoController;