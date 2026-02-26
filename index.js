const express = require('express');
const app = express();
const port = 3000;

// Definindo uma rota para a página inicial
app.get('/', (req, res) => {
    res.send('Olá! Este é o meu primeiro servidor Express.');
});

app.get('/info', (req, res) => {
    res.send('Servidor web desenvolvido em node.js com express!');
});

// Iniciando o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})