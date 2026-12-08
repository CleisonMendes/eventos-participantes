const express = require('express');
const sequelize = require('./database');
const inserirDados = require('./dados');
const routes = require('./routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Rotas
app.use(routes);

// Iniciar servidor
async function iniciarServidor() {
    try {
        await sequelize.authenticate();
        console.log('Banco de dados conectado!');

        await sequelize.sync();
        console.log('Tabelas criadas com sucesso!');

        await inserirDados();

        app.listen(PORT, () => {
            console.log(`Servidor funcionando em http://localhost:${PORT}`);
        });

    } catch (erro) {
        console.error('Erro ao iniciar servidor:', erro);
    }
}

iniciarServidor();