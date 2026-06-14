const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados SQLite:', err.message);
    } else {
        console.log('Conexão com o banco SQLite estabelecida com sucesso!');
    }
});

db.serialize(() => {
   
    db.run(`
        CREATE TABLE IF NOT EXISTS responsaveis (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS chamados (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            descricao TEXT NOT NULL,
            prioridade TEXT CHECK(prioridade IN ('Baixa', 'Média', 'Alta')) NOT NULL,
            status TEXT CHECK(status IN ('Aberto', 'Em andamento', 'Resolvido', 'Fechado')) DEFAULT 'Aberto',
            data_abertura DATETIME DEFAULT CURRENT_TIMESTAMP,
            responsavel_id INTEGER,
            FOREIGN KEY (responsavel_id) REFERENCES responsaveis(id)
        )
    `);
    
    console.log('Tabelas "responsaveis" e "chamados" verificadas/criadas no banco.');

  
    db.get("SELECT COUNT(*) AS total FROM responsaveis", [], (err, row) => {
        if (err) {
            console.error("Erro ao verificar registros de responsáveis:", err.message);
            return;
        }


        if (row.total === 0) {
            console.log('Banco vazio detectado! Semeando funcionários padrão...');
            
            const stmt = db.prepare("INSERT INTO responsaveis (nome) VALUES (?)");
            

            stmt.run("Larissa");
            stmt.run("Halbert");
            stmt.run("John Doe");
            
            stmt.finalize(); 
            console.log('Funcionários (Larissa, Halbert, John Doe) inseridos com sucesso!');
        } else {
            console.log(`Tabela de responsáveis já populada (Total: ${row.total}). Pulando seeding.`);
        }
    });
});

module.exports = db;