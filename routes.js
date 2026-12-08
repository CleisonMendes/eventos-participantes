const express = require('express');
const { Evento, Participante, Inscricao } = require('./models');

const router = express.Router();

// Rota inicial
router.get('/', (req, res) => {
    res.json({
        mensagem: 'Bem-vindo ao Sistema de Eventos!',
        rotas: {
            listarEventos: '/eventos',
            listarParticipantes: '/participantes',
            listarInscricoes: '/inscricoes',
            inscricoesConfirmadas: '/inscricoes/confirmadas',
            participantesDoEvento: '/eventos/:id/participantes',
            eventosDoParticipante: '/participantes/:id/eventos'
        }
    });
});

// Listar todos os eventos
router.get('/eventos', async (req, res) => {
    const resultado = await Evento.findAll();

    res.json(resultado);
});

// Listar todos os participantes
router.get('/participantes', async (req, res) => {
    const resultado = await Participante.findAll();

    res.json(resultado);
});

// Listar todas as inscricoes
router.get('/inscricoes', async (req, res) => {
    const resultado = await Inscricao.findAll({
        include: [
            {
                model: Evento,
                as: 'evento'
            },
            {
                model: Participante,
                as: 'participante'
            }
        ]
    });

    res.json(resultado);
});

// Listar inscricoes confirmadas
router.get('/inscricoes/confirmadas', async (req, res) => {
    const resultado = await Inscricao.findAll({
        where: {
            status: 'confirmada'
        }
    });

    res.json(resultado);
});

// Listar participantes de um evento
router.get('/eventos/:id/participantes', async (req, res) => {
    const resultado = await Inscricao.findAll({
        where: {
            eventoId: req.params.id
        },
        include: {
            model: Participante,
            as: 'participante'
        }
    });

    res.json(resultado);
});

// Listar eventos de um participante
router.get('/participantes/:id/eventos', async (req, res) => {
    const resultado = await Inscricao.findAll({
        where: {
            participanteId: req.params.id
        },
        include: {
            model: Evento,
            as: 'evento'
        }
    });

    res.json(resultado);
});

module.exports = router;