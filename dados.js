const { Evento, Participante, Inscricao } = require('./models');

// Array de eventos
const eventos = [
    {
        id: 1,
        titulo: 'Workshop de JavaScript',
        descricao: 'Introdução à programação com JavaScript',
        data: '2026-12-10',
        local: 'Sala 1'
    },
    {
        id: 2,
        titulo: 'Encontro de Desenvolvedores',
        descricao: 'Troca de experiências entre desenvolvedores',
        data: '2026-12-15',
        local: 'Auditório'
    },
    {
        id: 3,
        titulo: 'Workshop de Banco de Dados',
        descricao: 'Introdução ao SQL e Sequelize',
        data: '2026-12-20',
        local: 'Sala 2'
    }
];

// Array de participantes
const participantes = [
    {
        id: 1,
        nome: 'Ana Souza',
        email: 'ana@example.com',
        telefone: '11999990000'
    },
    {
        id: 2,
        nome: 'Pedro Lima',
        email: 'pedro@example.com',
        telefone: '11999990001'
    },
    {
        id: 3,
        nome: 'Mariana Silva',
        email: 'mariana@example.com',
        telefone: '11999990002'
    }
];

// Array de inscricoes
const inscricoes = [
    {
        id: 1,
        participanteId: 1,
        eventoId: 1,
        dataInscricao: '2026-11-20',
        status: 'confirmada'
    },
    {
        id: 2,
        participanteId: 2,
        eventoId: 1,
        dataInscricao: '2026-11-21',
        status: 'pendente'
    },
    {
        id: 3,
        participanteId: 1,
        eventoId: 2,
        dataInscricao: '2026-11-22',
        status: 'confirmada'
    },
    {
        id: 4,
        participanteId: 3,
        eventoId: 3,
        dataInscricao: '2026-11-23',
        status: 'confirmada'
    }
];

// Inserir os dados no banco
async function inserirDados() {
    await Evento.bulkCreate(eventos, {
        ignoreDuplicates: true
    });

    await Participante.bulkCreate(participantes, {
        ignoreDuplicates: true
    });

    await Inscricao.bulkCreate(inscricoes, {
        ignoreDuplicates: true
    });
}

module.exports = inserirDados;