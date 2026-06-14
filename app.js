const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');

const db = require('./models/database');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');  
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

/* app.get('/', (req, res) => {
    res.send('Sistema de Controle de Chamados Internos Rodando com Sucesso.');
}); */

const chamadoRotas = require('./routes/chamadoRoutes');

app.use('/chamados', chamadoRotas);

app.get('/', (req, res) => {
    res.redirect('/chamados');
});

app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`Servidor ativo em: http://localhost:${PORT}`);
    console.log(`==================================================`);
});