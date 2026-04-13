// Importação das dependências
const express = require('express');
const cors = require('cors');

// Inicialização do App
const app = express();
const PORT = 3000;

// Configuração de Middlewares
app.use(cors()); // Permite que outros domínios acessem sua API
app.use(express.json()); // Permite que a API entenda JSON

// Definição da Rota GET (Boas-vindas)
app.get('/', (req, res) => {
    return res.status(200).json({
        message: "Bem-vindo à nossa API REST!",
        status: "Online",
        timestamp: new Date().toISOString()
    });
});

// Inicialização do Servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
