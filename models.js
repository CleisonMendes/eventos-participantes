const { DataTypes } = require('sequelize');
const sequelize = require('./database');

// Tabela de eventos
const Evento = sequelize.define('Evento', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.STRING,
        allowNull: false
    },
    data: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    local: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

// Tabela de participantes
const Participante = sequelize.define('Participante', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    telefone: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

// Tabela de inscricoes
const Inscricao = sequelize.define('Inscricao', {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    participanteId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    eventoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dataInscricao: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

// Relacionamentos

// Uma inscricao pertence a um evento
Inscricao.belongsTo(Evento, {
    foreignKey: 'eventoId',
    as: 'evento'
});

// Um evento possui varias inscricoes
Evento.hasMany(Inscricao, {
    foreignKey: 'eventoId',
    as: 'inscricoes'
});

// Uma inscricao pertence a um participante
Inscricao.belongsTo(Participante, {
    foreignKey: 'participanteId',
    as: 'participante'
});

// Um participante possui varias inscricoes
Participante.hasMany(Inscricao, {
    foreignKey: 'participanteId',
    as: 'inscricoes'
});

// Exportar os modelos
module.exports = {
    Evento,
    Participante,
    Inscricao
};