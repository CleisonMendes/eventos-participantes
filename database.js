const { Sequelize } = require('sequelize');

// Conexao com o banco de dados
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './eventos.sqlite'
});

module.exports = sequelize;