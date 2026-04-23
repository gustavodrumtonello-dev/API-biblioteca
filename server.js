const express = require('express');
const cors = require('cors');

// Criando a aplicação
const app = express();

// Habilitando o CORS
app.use(cors());

// Definindo a porta
const PORT = 3000;

// Rota GET simples
app.get('/', (req, res) => {
    res.json({
        mensagem: 'Bem-vindo à API Biblioteca!'
    });
});

// Iniciando o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});