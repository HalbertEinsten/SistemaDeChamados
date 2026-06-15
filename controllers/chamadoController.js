const db = require('../models/database');

const chamadoController = {
  
    listar: (req, res) => {
        const { busca, status, responsavel } = req.query;
        let query = `
            SELECT chamados.*, responsaveis.nome AS responsavel_nome 
            FROM chamados
            LEFT JOIN responsaveis ON chamados.responsavel_id = responsaveis.id
            WHERE 1=1
        `;
        
        let parametros = [];
        if (busca && busca.trim() !== "") {
            query += ` AND (chamados.titulo LIKE ? OR chamados.descricao LIKE ?)`;
            const termoBusca = `%${busca.trim()}%`;
            parametros.push(termoBusca, termoBusca);
        }
        if (status && status.trim() !== "") {
            query += ` AND chamados.status = ?`;
            parametros.push(status.trim());
        }
        if (responsavel && responsavel.trim() !== "") {
            if (responsavel === "nao_atribuido") {
                query += ` AND chamados.responsavel_id IS NULL`;
            } else {
                query += ` AND chamados.responsavel_id = ?`;
                parametros.push(responsavel.trim());
            }
        }
        query += ` ORDER BY chamados.id DESC`;

        db.all(query, parametros, (err, chamados) => {
            if (err) {
                console.error("Erro ao buscar chamados filtrados:", err.message);
                return res.status(500).send("Erro ao carregar o painel.");
            }
            db.all("SELECT status FROM chamados", [], (errAll, todosChamados) => {
                if (errAll) return res.status(500).send("Erro ao calcular métricas.");

                let abertos = todosChamados.filter(c => c.status === 'Aberto').length;
                let emAndamento = todosChamados.filter(c => c.status === 'Em andamento').length;
                let resolvidos = todosChamados.filter(c => c.status === 'Resolvido' || c.status === 'Fechado').length;
                
                db.all("SELECT * FROM responsaveis ORDER BY nome ASC", [], (errResp, listaResponsaveis) => {
                    if (errResp) return res.status(500).send("Erro ao carregar lista de responsáveis.");
                    
                    res.render('index', { 
                        chamados, 
                        abertos, 
                        emAndamento, 
                        resolvidos,
                        funcionarios: listaResponsaveis,
                        valoresFiltro: { 
                            busca: busca || "", 
                            status: status || "", 
                            responsavel: responsavel || "" 
                        }
                    });
                });
            });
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
        
        const ejecutarInsert = (idDoResponsavel) => {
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
            ejecutarInsert(responsavel_id);
        } else {
            console.log("Atribuição Automática ativada! Calculando carga de trabalho...");
            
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
                ejecutarInsert(idAutomatico);
            });
        }
    },


    detalhes: (req, res) => {
        const { id } = req.params;
        const query = `
            SELECT chamados.*, responsaveis.nome AS responsavel_nome 
            FROM chamados
            LEFT JOIN responsaveis ON chamados.responsavel_id = responsaveis.id
            WHERE chamados.id = ?
        `;
        db.get(query, [id], (err, chamado) => {
            if (err) {
                console.error("Erro ao buscar detalhes do chamado:", err.message);
                return res.status(500).send("Erro interno ao carregar detalhes.");
            }
            if (!chamado) {
                return res.status(404).send("Chamado não encontrado.");
            }
            res.render('detail', { chamado });
        });
    },
    deletar: (req, res) => {
        const { id } = req.params;
        const query = `DELETE FROM chamados WHERE id = ?`;

        db.run(query, [id], function(err) {
            if (err) {
                console.error("❌ Erro ao excluir chamado:", err.message);
                return res.status(500).send("Erro ao tentar excluir o chamado.");
            }
            console.log(`🗑️ Chamado #${id} foi excluído do sistema.`);
            res.redirect('/chamados');
        });
    }
};

module.exports = chamadoController;